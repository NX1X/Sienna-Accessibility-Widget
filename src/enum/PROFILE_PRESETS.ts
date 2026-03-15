import seizureSafeIcon from "../icons/seizureSafeIcon.svg"
import blindIcon from "../icons/blindIcon.svg"
import visuallyImpairedIcon from "../icons/visuallyImpairedIcon.svg"
import adhdFriendlyIcon from "../icons/adhdFriendlyIcon.svg"
import cognitiveLearningIcon from "../icons/cognitiveLearningIcon.svg"
import motorImpairedIcon from "../icons/motorImpairedIcon.svg"

export interface IProfile {
    key: string;
    label: string;
    description: string;
    icon: string;
    settings: { [key: string]: any };
}

export const PROFILES: IProfile[] = [
    {
        key: 'seizure-safe',
        label: 'Seizure Safe Profile',
        description: 'Stops animations and reduces color saturation.',
        icon: seizureSafeIcon,
        settings: {
            'stop-animations': true,
            'low-saturation': true
        }
    },
    {
        key: 'blind',
        label: 'Blind Profile',
        description: 'Activates the screen reader for auditory navigation.',
        icon: blindIcon,
        settings: {
            'screen-reader': true
        }
    },
    {
        key: 'visually-impaired',
        label: 'Visually Impaired Profile',
        description: 'Enhances contrast and text size for better visibility.',
        icon: visuallyImpairedIcon,
        settings: {
            'high-contrast': true,
            'font-size': 120, // Increase slightly
            'big-cursor': true,
            'readable-font': true
        }
    },
    {
        key: 'adhd-friendly',
        label: 'ADHD Friendly Profile',
        description: 'Reduces distractions with reading focus tools.',
        icon: adhdFriendlyIcon,
        settings: {
            'readable-guide': true,
            'stop-animations': true
        }
    },
    {
        key: 'cognitive-learning',
        label: 'Cognitive & Learning Profile',
        description: 'Helpful tools for reading and focus.',
        icon: cognitiveLearningIcon,
        settings: {
            'readable-font': true,
            'highlight-title': true,
            'highlight-links': true
        }
    },
    {
        key: 'motor-impaired',
        label: 'Motor Impaired Profile',
        description: 'Optimizes site for keyboard and simplified interaction.',
        icon: motorImpairedIcon,
        settings: {
            'highlight-links': true,
            'big-cursor': true
        }
    }
];
