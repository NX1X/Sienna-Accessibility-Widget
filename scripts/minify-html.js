// Minifies the HTML and SVG templates that the build inlines as text.
//
// It replaces html-minifier 4.0.0, which is unmaintained and has an unfixed
// ReDoS advisory (GHSA-pfq8-rq6v-vf5m). It ports the parts of html-minifier
// that the build used (removeComments, removeEmptyAttributes and
// collapseWhitespace) and gives the same output for the templates in src/.
//
// Limits: it does not support <pre>, <textarea>, <script> or <style> (it
// throws), and it keeps attributes without a value as they are.

const ws = '[ \\n\\r\\t\\f]';
const tagSet = (list) => new Set(list.split(','));

// Tag lists from html-minifier 4.0.0 (src/htmlminifier.js).
const INLINE_TAGS = tagSet('a,abbr,acronym,b,bdi,bdo,big,button,cite,code,del,dfn,em,font,i,ins,kbd,label,mark,math,nobr,object,q,rp,rt,rtc,ruby,s,samp,select,small,span,strike,strong,sub,sup,svg,textarea,time,tt,u,var');
const INLINE_TEXT_TAGS = tagSet('a,abbr,acronym,b,big,del,em,font,i,ins,kbd,mark,nobr,rp,s,samp,small,span,strike,strong,sub,sup,time,tt,u,var');
const SELF_CLOSING_INLINE_TAGS = tagSet('comment,img,input,wbr');
// URI and number attributes whose values html-minifier trims, by tag.
const TRIMMED_ATTRS = Object.fromEntries(Object.entries({
  a: 'href,tabindex', area: 'href,tabindex', link: 'href', base: 'href', button: 'tabindex',
  img: 'src,longdesc,usemap', input: 'src,usemap,maxlength,tabindex', form: 'action', head: 'profile',
  object: 'classid,codebase,data,usemap,tabindex', q: 'cite', blockquote: 'cite', ins: 'cite', del: 'cite',
  select: 'size,tabindex', col: 'span', colgroup: 'span', th: 'rowspan,colspan', td: 'rowspan,colspan',
}).map(([tag, attrs]) => [tag, tagSet(attrs)]));
const EMPTY_REMOVABLE_ATTR = /^(?:class|id|style|title|lang|dir|on(?:focus|blur|change|click|dblclick|mouse(?:down|up|over|move|out)|key(?:press|down|up)))$/;
const UNSUPPORTED_TAGS = tagSet('pre,textarea,script,style');

// A comment or a tag. The parts have names, so the pattern is easier to read.
const COMMENT = String.raw`<!--([\s\S]*?)--!?>`;
const ATTR_VALUE = String.raw`"[^"]*"|'[^']*'|[^\s"'=<>` + '`]+';
const ATTR = String.raw`\s+[^\s"'=/>]+(?:\s*=\s*(?:${ATTR_VALUE}))?`;
const TAG = String.raw`<(\/?)([a-zA-Z][\w:-]*)((?:${ATTR})*)\s*(\/?)>`;
const TOKEN_RE = new RegExp(`${COMMENT}|${TAG}`, 'g');
const ATTR_RE = /([^\s"'=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

const trim = (str) => str.replace(new RegExp(`^${ws}+`), '').replace(new RegExp(`${ws}+$`), '');

function collapseWhitespaceAll(str) {
  return str.replace(/[ \n\r\t\f\xA0]+/g, (spaces) =>
    spaces === '\t' ? '\t' : spaces.replace(/(^|\xA0+)[^\xA0]+/g, '$1 '));
}

function collapseWhitespace(str, trimLeft, trimRight, collapseAll) {
  if (trimLeft) {
    str = str.replace(/^[ \n\r\t\f\xA0]+/, (spaces) =>
      spaces.replace(/^[^\xA0]+/, '').replace(/(\xA0+)[^\xA0]+/g, '$1 '));
  }
  if (trimRight) {
    str = str.replace(/[ \n\r\t\f\xA0]+$/, (spaces) =>
      spaces.replace(/[^\xA0]+(\xA0+)/g, ' $1').replace(/[^\xA0]+$/, ''));
  }
  return collapseAll ? collapseWhitespaceAll(str) : str;
}

// prevTag and nextTag use the html-minifier form: "div" for <div>, "/div" for </div>.
function collapseWhitespaceSmart(str, prevTag, nextTag) {
  let trimLeft = Boolean(prevTag) && !SELF_CLOSING_INLINE_TAGS.has(prevTag);
  if (trimLeft) {
    trimLeft = prevTag[0] === '/' ? !INLINE_TAGS.has(prevTag.slice(1)) : !INLINE_TEXT_TAGS.has(prevTag);
  }
  let trimRight = Boolean(nextTag) && !SELF_CLOSING_INLINE_TAGS.has(nextTag);
  if (trimRight) {
    trimRight = nextTag[0] === '/' ? !INLINE_TEXT_TAGS.has(nextTag.slice(1)) : !INLINE_TAGS.has(nextTag);
  }
  return collapseWhitespace(str, trimLeft, trimRight, Boolean(prevTag && nextTag));
}

function buildAttrs(rawAttrs, tag, nameOf) {
  let out = '';
  for (const [, rawName, dq, sq, unquoted] of rawAttrs.matchAll(ATTR_RE)) {
    const name = nameOf(rawName);
    let value = dq ?? sq ?? unquoted;
    if (value === undefined) {
      out += ` ${name}`;
      continue;
    }
    if (name === 'class') value = collapseWhitespaceAll(trim(value));
    else if (name === 'style') value = trim(value).replace(/\s*;$/, ';');
    else if (/^on[a-z]{3,}$/.test(name)) value = trim(value).replace(/^javascript:\s*/i, '');
    else if (TRIMMED_ATTRS[tag]?.has(name)) value = trim(value);
    if (/^\s*$/.test(value) && (EMPTY_REMOVABLE_ATTR.test(name) || (tag === 'input' && name === 'value'))) continue;
    const quote = (value.match(/'/g) || []).length < (value.match(/"/g) || []).length ? "'" : '"';
    out += ` ${name}=${quote}${value.replaceAll(quote, quote === '"' ? '&#34;' : '&#39;')}${quote}`;
  }
  return out;
}

function minifyHtml(input) {
  const buffer = [];
  let currentChars = '';
  let currentTag = '';
  let charsPrevTag;
  let hasChars = false;
  let svgDepth = 0;
  let prevTag; // the last tag before a text node, as html-minifier's parser reports it

  // Looks back for trailing whitespace before nextTag, skipping inline end tags.
  const trimTrailingWhitespace = (index, nextTag) => {
    for (; index >= 0; index--) {
      const str = buffer[index];
      if (/^<\/[\w:-]+>$/.test(str)) continue;
      if (/>$/.test(str) || (buffer[index] = collapseWhitespaceSmart(str, null, nextTag))) break;
    }
  };
  const squashTrailingWhitespace = (nextTag) => {
    let index = buffer.length - 1;
    if (buffer.length > 1 && buffer[index] === '') index--;
    trimTrailingWhitespace(index, nextTag);
  };

  const chars = (rawText, nextTag) => {
    let text = rawText;
    let prev = prevTag === '' ? 'comment' : prevTag;
    const next = nextTag === '' ? 'comment' : nextTag;
    if (prev === 'comment') {
      const prevComment = buffer[buffer.length - 1];
      if (!prevComment) prev = charsPrevTag;
      if (buffer.length > 1 && (!prevComment || / $/.test(currentChars))) {
        const charsIndex = buffer.length - 2;
        buffer[charsIndex] = buffer[charsIndex].replace(/\s+$/, (spaces) => {
          text = spaces + text;
          return '';
        });
      }
    }
    if (prev && INLINE_TEXT_TAGS.has(prev[0] === '/' ? prev.slice(1) : prev)) {
      text = collapseWhitespace(text, /(?:^|\s)$/.test(currentChars));
    }
    text = prev || next ? collapseWhitespaceSmart(text, prev, next) : collapseWhitespace(text, true, true);
    if (!text && /\s$/.test(currentChars) && prev && prev[0] === '/') {
      trimTrailingWhitespace(buffer.length - 1, next);
    }
    if (next !== 'html' && !(prev && next)) text = collapseWhitespace(text, false, false, true);
    charsPrevTag = /^\s*$/.test(text) ? prev : 'comment';
    currentChars += text;
    if (text) hasChars = true;
    buffer.push(text);
  };

  const matches = [...input.matchAll(TOKEN_RE)];
  let last = 0;
  matches.forEach((match, i) => {
    if (match.index > last) {
      const following = matches[i];
      chars(input.slice(last, match.index), following[3] ? (following[2] ? '/' : '') + following[3] : '');
      prevTag = '';
    }
    last = match.index + match[0].length;

    const [, comment, closing, rawName, rawAttrs, selfClose] = match;
    if (comment !== undefined) {
      buffer.push('');
      prevTag = '';
      return;
    }
    const lower = rawName.toLowerCase();
    if (UNSUPPORTED_TAGS.has(lower)) throw new Error(`minify-html: <${lower}> is not supported`);

    if (closing) {
      if (lower === 'svg') svgDepth--;
      const tag = svgDepth > 0 ? rawName : lower;
      squashTrailingWhitespace(`/${tag}`);
      const isElementEmpty = tag === currentTag && !hasChars;
      if (tag === currentTag) currentTag = '';
      buffer.push(`</${tag}>`);
      charsPrevTag = `/${tag}`;
      if (!INLINE_TAGS.has(tag)) currentChars = '';
      else if (isElementEmpty) currentChars += '|';
      prevTag = `/${lower}`;
      return;
    }

    if (lower === 'svg') svgDepth++;
    const inSvg = svgDepth > 0;
    const tag = inSvg ? rawName : lower;
    const nameOf = inSvg ? (name) => name : (name) => name.toLowerCase();
    currentTag = tag;
    charsPrevTag = tag;
    if (!INLINE_TEXT_TAGS.has(tag)) currentChars = '';
    hasChars = false;
    squashTrailingWhitespace(tag);
    buffer.push(`<${tag}${buildAttrs(rawAttrs, tag, nameOf)}${selfClose && inSvg ? '/' : ''}>`);
    if (selfClose && lower === 'svg') svgDepth--;
    prevTag = lower;
  });
  if (last < input.length) {
    chars(input.slice(last), '');
  }
  squashTrailingWhitespace('br');
  return buffer.join('').trim();
}

module.exports = { minifyHtml };
