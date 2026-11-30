import appColors from '../../theme/colors.json';
import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import Svg, { Rect } from "react-native-svg";
import {
  Home,
  Package,
  Search,
  ShoppingCart,
} from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TAB_ICON_SIZE = 22;

const TAB_CONFIG: Record<string, { icon?: any; label: string; svgIcon?: "more" }> = {
  Home:     { icon: Home,         label: "Home"     },
  Products: { icon: Package,      label: "Products" },
  Search:   { icon: Search,       label: "Search"   },
  Cart:     { icon: ShoppingCart, label: "Cart"     },
  Profile:  { label: "More", svgIcon: "more" },
};

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 64 + insets.bottom,
        paddingBottom: insets.bottom,
        backgroundColor: appColors.white,
        borderTopWidth: 1,
        borderTopColor: appColors.border,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        paddingHorizontal: 4,
        elevation: 20,
        shadowColor: appColors.black,
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: -4 },
      }}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const cfg = TAB_CONFIG[route.name] ?? { icon: Home, label: route.name };
        const Icon = cfg.icon ?? Home;
        const renderIcon = (color: string, size: number) =>
          cfg.svgIcon === "more" ? (
            <Svg width={size} height={size} viewBox="-1.6 -1.6 27.2 27.2">
              <Rect x="0" y="0" width="10.4" height="10.4" rx="1.8" fill={color} />
              <Rect x="13.1" y="0" width="10.4" height="10.4" rx="1.8" fill={color} />
              <Rect x="0" y="13.1" width="10.4" height="10.4" rx="1.8" fill={color} />
              <Rect
                x="14.2"
                y="14.2"
                width="8.1"
                height="8.1"
                rx="1"
                transform="rotate(45 18.25 18.25)"
                fill={color}
              />
            </Svg>
          ) : (
            <Icon color={color} size={size} strokeWidth={focused ? 2.5 : 2} />
          );

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            activeOpacity={0.8}
            onPress={onPress}
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 6,
            }}>
            {focused ? (
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: appColors.primary,
                  height: 48,
                  width: 48,
                  borderRadius: 24,
                }}>
                {renderIcon(appColors.white, TAB_ICON_SIZE)}
              </View>
            ) : (
              <View style={{ alignItems: "center" }}>
                <View style={{ marginBottom: 3 }}>
                  {renderIcon(appColors.mutedLight, TAB_ICON_SIZE)}
                </View>
                <Text
                  style={{
                    color: appColors.mutedLight,
                    fontSize: 11,
                    fontWeight: "500",
                  }}>
                  {cfg.label}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}