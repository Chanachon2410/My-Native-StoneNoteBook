import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import ProductCard from './components/ProductCard';
import products from './data';

const App = () => {
  const [cart, setCart] = useState<any[]>([]);

  const handleAddToCart = (product: any) => {
    const productToAdd = { id: product.id, name: product.name, price: product.price };
    setCart((prevCart) => [...prevCart, productToAdd]);
  };

  const renderListHeader = () => (
    <View style={styles.listHeaderContainer}>
      <Text style={styles.featuredTitle}>สินค้าแนะนำ</Text>
      <View style={styles.cartContainer}>
        <Text style={styles.cartText}>Cart: {cart.length} items</Text>
        <TouchableOpacity style={styles.viewCartButton}>
          <Text style={styles.viewCartButtonText}>View Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Laptop Store
        </Text>
      </View>
      
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ProductCard
              name={item.name}
              price={item.price}
              Image={item.Image}
              onAddToCart={() => handleAddToCart(item)}
            />
          </View>
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={5} // <--- (แก้ไข 1/2) เปลี่ยนจาก 4 เป็น 5
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={renderListHeader} 
      />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#2C3E50',
    paddingVertical: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  listHeaderContainer: {
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  featuredTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  cartContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
    backgroundColor: '#F4F6F7',
    padding: 16,
    borderRadius: 12,
  },
  cartText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  viewCartButton: {
    backgroundColor: '#007BFF',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  viewCartButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingHorizontal: 8,
  },
  cardWrapper: {
    flex: 1 / 5, // <--- (แก้ไข 2/2) เปลี่ยนจาก 1/4 เป็น 1/5
    padding: 8, 
  },
});