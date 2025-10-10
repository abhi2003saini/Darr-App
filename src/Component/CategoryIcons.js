import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import colors from '../constant/colors';
import images from '../constant/Image/images';
import { useTranslation } from 'react-i18next';

const categories = [
  { id: '1', title: 'categories.parks', icon: images.TreeIcon },
  { id: '2', title: 'categories.historical', icon: images.HistoricalIcon },
  { id: '3', title: 'categories.farms', icon: images.fFarm },
  { id: '4', title: 'categories.trending', icon: images.trends },
  { id: '5', title: 'categories.pools', icon: images.pools },
];


const CategoryIcons = () => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        horizontal
        keyExtractor={(item, inbox) => item.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={[styles.item, { marginLeft: index === 0 ? 0 : 10 }]}
          >
            <View style={styles.iconWrapper}>
              <Image
                source={item.icon}
                style={styles.icon}
                resizeMode="contain"
              />
            </View>
<Text style={styles.label}>{t(item.title)}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default CategoryIcons;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 18,
    marginTop: 5,
  },
  item: {
    alignItems: 'center',
    bottom: 1,
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: colors.black,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
    gap: 5,
  },
  icon: {
    width: 30,
    height: 30,
  },
  label: {
    marginTop: 5,
    fontSize: 13,
    fontWeight: '500',
    color: colors.black,
  },
});
