import { Alert } from "react-native";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { updateCreateProduct } from "@/core/products/actions/create-update-product.action";
import { getProductById } from "@/core/products/actions/get-product-by-id.action";
import { Product } from "@/core/products/interfaces/product.interface";
import { useCameraStore } from "@/presentation/store/useCameraStore";
import { useRef } from "react";

export const useProduct = (productId: string) => {

  const { clearImages } = useCameraStore();

  const queryClient = useQueryClient();
  const productIdRef = useRef(productId); // new / UUID
  
  const productQuery = useQuery({
    queryKey: ['products', productId],
    queryFn: () => getProductById(productId),
    staleTime: 1000 * 60 * 60, // 1 hora
  });
  
  // Mutacion => https://www.udemy.com/course/react-native-expo/learn/lecture/46393637
  const productMutation = useMutation({
    mutationFn: async(data: Product) => updateCreateProduct({
      ...data,
      id: productIdRef.current
    }),
    onSuccess: (data: Product) => {
      productIdRef.current = data.id;

      clearImages();
      
      // Invalidar products queries => https://www.udemy.com/course/react-native-expo/learn/lecture/46394743
      queryClient.invalidateQueries({
        queryKey: ['products', 'infinite'],
      });
      queryClient.invalidateQueries({
        queryKey: ['products', data.id],
      });

      Alert.alert('Producto guardado', `${data.title} El producto se guardo correctamente`);
    }
  });

  // Mantener el id del producto en caso de ser uno nuevo

  return {
    productQuery,
    productMutation,
  }
};