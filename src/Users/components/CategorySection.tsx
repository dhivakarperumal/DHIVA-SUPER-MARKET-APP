import appColors from '../../theme/colors.json';
import React, { useEffect, useState, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import api from '../../api';
import { useStore } from '../../context/StoreContext';

const { width } = Dimensions.get('window');
const SIDE_PADDING = 16;
const ITEM_GAP = 4;
const MAX_ITEM_WIDTH = 112;
const SKELETON_WIDTH = Math.min(MAX_ITEM_WIDTH, (width - SIDE_PADDING * 2 - ITEM_GAP * 2) / 3);

const defaultImage = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c';

export const CategorySection = () => {
  const navigation = useNavigation<any>();
  const { categoriesCache, setCategoriesCache } = useStore();
  const [categories, setCategories] = useState(categoriesCache || []);
  const [loading, setLoading] = useState(!categoriesCache || categoriesCache.length === 0);

  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  const fetchCategories = async () => {
    try {
      if (categoriesCache && categoriesCache.length > 0) {
        setCategories(categoriesCache);
        setLoading(false);
        return;
      }

      const res = await api.get('/categories');
      const data = Array.isArray(res.data) ? res.data : [];
      const sortedData = data.sort((a: any, b: any) => a.id - b.id);
      setCategories(sortedData);
      setCategoriesCache(sortedData);
    } catch (error) {
      console.error(error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [categoriesCache, setCategoriesCache]);

  useEffect(() => {
    if (loading) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 0.3,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [loading, pulseAnim]);

  const itemCount = Math.max(categories.length, 1);
  const itemWidth = Math.max(
    0,
    Math.min(
      MAX_ITEM_WIDTH,
      (width - SIDE_PADDING * 2 - ITEM_GAP * (itemCount - 1)) / itemCount
    )
  );
  const imageSize = Math.max(0, Math.min(72, itemWidth - 8));
  const labelSize = Math.max(6, Math.min(13, itemWidth * 0.25));

  const renderCategoryItem = ({ item: cat, index }: { item: any; index: number }) => {
    const name = String(cat?.name || "Category").trim();
    const image =
      typeof cat?.images === "string"
        ? cat.images
        : Array.isArray(cat?.images)
          ? cat.images[0]
          : cat?.image || defaultImage;

    return (
      <TouchableOpacity
        key={`${cat?.id || name}-${index}`}
        activeOpacity={0.9}
        className="items-center"
        style={{ width: itemWidth }}
        onPress={() => {
          navigation.navigate('Search', {
            categoryId: cat.id,
            categoryName: name,
          });
        }}
      >
       
        <View
          className="w-full bg-white rounded-2xl border border-gray-100 items-center"
          style={{
            elevation: 4,
            shadowColor: appColors.black,
            shadowOpacity: 0.08,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.12,
            elevation: 8,
            paddingVertical: 8,
            paddingHorizontal: 3,
          }}
        >
          <View
            className="bg-gray-50 rounded-lg items-center justify-center"
            style={{ width: imageSize, height: imageSize }}
          >
            <Image
              source={{ uri: image }}
              style={{ width: imageSize * 0.8, height: imageSize * 0.8 }}
              resizeMode="contain"
            />
          </View>

          <Text
            numberOfLines={1}
            style={{
              marginTop: 6,
              fontSize: labelSize,
              fontWeight: '800',
              color: appColors.textMuted,
              textAlign: 'center',
              lineHeight: labelSize + 3,
              width: '100%',
            }}
          >
            {name}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderSkeletonCard = (key: number) => (
    <Animated.View
      key={key}
      className="bg-white rounded-2xl border border-gray-100 items-center py-3 px-2"
      style={{
        width: SKELETON_WIDTH,
        opacity: pulseAnim,
        elevation: 2,
        shadowColor: appColors.black,
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
      }}
    >
      <View
        className="bg-gray-100 rounded-lg mb-3"
        style={{ width: Math.min(72, SKELETON_WIDTH - 8), height: Math.min(72, SKELETON_WIDTH - 8) }}
      />
      <View style={{ width: Math.min(64, SKELETON_WIDTH - 8, 100), height: 8 }} className="bg-gray-200 rounded-full" />
    </Animated.View>
  );

  return (
    <View
      className="py-6 bg-white"
      style={{ overflow: 'visible' }}
    >
      <View className="px-4 flex-row justify-between items-end mb-6">
        <View>
          <Text className="text-[24px] font-black text-gray-900">
            Shop by <Text className="text-green-600">Category</Text>
          </Text>
          <View className="w-16 h-1 bg-green-600 rounded-full mt-2" />
        </View>
      </View>

      {loading ? (
        <View style={{ flexDirection: 'row', paddingHorizontal: SIDE_PADDING, gap: ITEM_GAP }}>
          {Array.from({ length: 3 }, (_, index) => renderSkeletonCard(index))}
        </View>
      ) : (
        <View style={{ flexDirection: 'row', paddingHorizontal: SIDE_PADDING, gap: ITEM_GAP }}>
          {categories.map((category, index) =>
            renderCategoryItem({ item: category, index })
          )}
        </View>
      )}
    </View>
  );
};
