
import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    GestureResponderEvent,
    StyleProp,
    ViewStyle,
    TextStyle,
    View,
    Image,
    ImageProps,
} from 'react-native';
import { DarkTheme, CommonTheme, LightTheme } from '../styles/Theme';
import { FontSize } from '../styles/FontSize';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { useTheme } from '../hooks/ThemeContext';

type ButtonVariant = 'primary' | 'secondary';

interface Props {
    title: string;
    onPress: (event: GestureResponderEvent) => void;
    disabled?: boolean;
    loading?: boolean;
    variant?: ButtonVariant;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    icon?: ImageProps;
    buttonType?: 'primary' | 'secondary';
    iconRoatation?: number;
}

const CustomButton: React.FC<Props> = ({
    title,
    onPress,
    disabled = false,
    loading = false,
    icon,
    buttonType = 'primary',
    iconRoatation = 180
}) => {

    const { theme } = useTheme();
    const themeStyles = theme === 'dark' ? DarkTheme : LightTheme;

    const styles = StyleSheet.create({
        button: {
            width: '100%',
            paddingVertical: responsiveHeight(1.5),
            borderRadius: 12,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: disabled ? themeStyles.input : buttonType === 'primary' ? CommonTheme.primary : themeStyles.background,
            gap: responsiveWidth(2),
        },
        arrow: {
            width: responsiveHeight(2),
            height: responsiveHeight(2),
            tintColor: buttonType === 'primary' ? DarkTheme.text : themeStyles.text,
            transform: [{ rotate: iconRoatation + 'deg' }]
        },
        text: {
            fontSize: FontSize.button,
            fontWeight: '600',
            color: buttonType === 'primary' ? DarkTheme.text : themeStyles.text,
        },
    });

    return (
        <View style={{ marginTop: responsiveHeight(1.5) }}>
            <TouchableOpacity
                style={[
                    styles.button,
                    // { opacity: disabled ? 0.6 : 1 },
                ]}
                activeOpacity={0.7}
                onPress={onPress}
                disabled={disabled || loading}
                accessibilityRole="button"
            >
                <View >
                    {loading ? (
                        <ActivityIndicator color={DarkTheme.text} size={'small'} />
                    ) : (
                        < View style ={{flexDirection:'row', alignItems:'center', gap: responsiveWidth(3)}}>
                            {icon &&
                                <Image style={styles.arrow} source={icon} />
                            }
                            <Text allowFontScaling={false} style={[styles.text]}>
                                {title}
                            </Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        </View>
    );
};

export default CustomButton;
