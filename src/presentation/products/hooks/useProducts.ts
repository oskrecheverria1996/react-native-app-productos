import { getProducts } from "@/core/products/actions/get-products.action";
import { useInfiniteQuery } from "@tanstack/react-query";

// https://www.udemy.com/course/react-native-expo/learn/lecture/46387143
export const useProducts = () => {

    const productsQuery = useInfiniteQuery({
        queryKey: ['products', 'infinite'],
        queryFn: ({pageParam}) => getProducts(20, pageParam * 20),

        staleTime: 1000 * 60 * 60, // 1 hora
        
        initialPageParam: 0,
        getNextPageParam: (lastPage, allPages) => allPages.length
    })

    return {
        productsQuery,

        // Methods
        loadNextPage: productsQuery.fetchNextPage,
    }
};