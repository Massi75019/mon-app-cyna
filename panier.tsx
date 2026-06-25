import { Ionicons } from '@expo/vector-icons';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';

// Définition du type pour les produits du panier
interface Produit {
  id_produit: string;
  nom: string;
  prix_unique: number;
}

export default function Panier() {
  const { panier, retirerDuPanier } = useCart();
  const { isDark } = useTheme();

  // Typage explicite du reduce pour éviter les erreurs "any"
  const total = panier.reduce((sum: number, item: Produit) => sum + item.prix_unique, 0);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]}>
      <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>Votre Panier</Text>
      
      <FlatList
        data={panier}
        keyExtractor={(item, index) => item.id_produit + index} // Clé plus robuste
        renderItem={({ item }: { item: Produit }) => (
          <View style={[styles.card, { backgroundColor: isDark ? '#1e1e1e' : '#fff' }]}>
            <View>
              <Text style={{ color: isDark ? '#fff' : '#000', fontWeight: 'bold' }}>{item.nom}</Text>
              <Text style={{ color: '#007AFF' }}>{item.prix_unique.toFixed(2)} €</Text>
            </View>
            <TouchableOpacity onPress={() => retirerDuPanier(item.id_produit)}>
              <Ionicons name="trash" size={20} color="#ff3b30" />
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={[styles.totalContainer, { backgroundColor: isDark ? '#1e1e1e' : '#fff' }]}>
        <Text style={{ color: isDark ? '#fff' : '#000', fontSize: 18 }}>Total : {total.toFixed(2)} €</Text>
        <TouchableOpacity style={styles.btn}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Commander</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  card: { padding: 15, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  totalContainer: { padding: 20, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  btn: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, marginTop: 10, width: '100%', alignItems: 'center' }
});