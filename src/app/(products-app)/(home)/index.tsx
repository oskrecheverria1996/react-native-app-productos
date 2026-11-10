import { ActivityIndicator, View } from "react-native";

import { router } from "expo-router";

import ProductList from "@/presentation/products/components/ProductList";
import { useProducts } from "@/presentation/products/hooks/useProducts";
import { FAB } from "@/presentation/theme/components/FAB";

const HomeScreen = () => {

  const { productsQuery, loadNextPage } = useProducts();

  if (productsQuery.isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size={30} />
      </View>
    )
  }

  return <View style={{ paddingHorizontal: 10 }}>
    <ProductList 
      products={productsQuery.data?.pages.flatMap(page => page) ?? []} // => flatMap vuelve [[], [], [],] a [] => min 7:30 https://www.udemy.com/course/react-native-expo/learn/lecture/46387465
      loadNextPage={loadNextPage}  
    />

    <FAB
      iconName="add-outline"
      onPress={() => router.push('/(products-app)/product/new')} // min 2:00 => https://www.udemy.com/course/react-native-expo/learn/lecture/46395131
    />
  </View>

}

export default HomeScreen;