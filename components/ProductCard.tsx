import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'

// Type definition (เหมือนเดิม)
type ProductCardProps = {
  name: string;
  price: number;
  Image: string;
  onAddToCart: () => void; 
}

const ProductCard = (props: ProductCardProps) => {
  return (
    <View style={styles.card}>
      <Image style={styles.image} source={{ uri: props.Image }} />
      <View style={styles.textContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {props.name}
        </Text>
        <Text style={styles.price}>
          ${props.price.toFixed(2)}
        </Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={props.onAddToCart}
        >
          <Text style={styles.addButtonText}>เพิ่มตะกร้า</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default ProductCard

// ⬇️ --- (อัปเดต Stylesheet) --- ⬇️

const styles = StyleSheet.create({
  card: {
    flex: 1, 
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, // (แก้ไข) ลดเงาให้อ่อนลง ดูสะอาดตา
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden', 
    borderWidth: 1, // (เพิ่ม) เพิ่มเส้นขอบบางๆ
    borderColor: '#EEEEEE', // (เพิ่ม) สีขอบเทาอ่อน (กันการ์ดจมหายไปกับพื้นหลังสีขาว)
  },
  image: {
    width: '100%',
    aspectRatio: 1, 
    resizeMode: 'cover',
  },
  textContainer: {
    padding: 12, 
  },
  name: {
    fontSize: 14, 
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
    minHeight: 34, 
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50', // (แก้ไข) เปลี่ยนจากสีแดง เป็นสีเทาเข้ม (สีเดียวกับ Header)
    marginBottom: 8,
  },
  addButton: {
    backgroundColor: '#007BFF', // (แก้ไข) เปลี่ยนเป็นสีน้ำเงินใหม่ (สีเดียวกับ View Cart)
    borderRadius: 8,
    paddingVertical: 8, 
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  }
})