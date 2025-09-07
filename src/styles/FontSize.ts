// src/styles/FontSize.js
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { RFPercentage } from 'react-native-responsive-fontsize';

export const FontSize = {
    // ——— Global aliases ———
    small: responsiveFontSize(1.4),     // same as smallText
    medium: responsiveFontSize(1.5),  // same as mediumText
    large: responsiveFontSize(1.7),   // same as largeText

    // ——— Headings ———
    largeHeading: responsiveFontSize(4.5),
    mediumHeading: responsiveFontSize(3.5),
    heading: responsiveFontSize(2.5),
    smallHeading: responsiveFontSize(2.3),

    // ——— Sub-headings ———
    largeSubHeading: responsiveFontSize(1.9),
    subHeading: responsiveFontSize(1.7),
    smallSubHeading: responsiveFontSize(1.5),

    // ——— Form labels & placeholders ———
    inputFieldsLabel: responsiveFontSize(1.6),
    inputFields: responsiveFontSize(1.7),
    placeholderBlurred: responsiveFontSize(1.5),
    placeholderFocused: responsiveFontSize(1.3),

    // ——— Buttons ———
    largeButton: responsiveFontSize(2),
    button: responsiveFontSize(1.8),
    smallButton: responsiveFontSize(1.5),

    // ——— Body text ———
    largeText: responsiveFontSize(1.7),
    mediumText: responsiveFontSize(1.5),
    text: responsiveFontSize(1.3),
    smallText: responsiveFontSize(1),

    // ——— Navigation ———
    navigationHeading: RFPercentage(1.9),
};
