import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { supabase } from '../../lib/supabase';

interface Produit {
  id_produit: string;
  nom: string;
  description_courte: string | null;
  prix_unique: number;
}

export default function Catalogue() {
  const router = useRouter(); // Utilisation du routeur pour éviter le crash Link/asChild
  const [loading, setLoading] = useState(true);
  const [produits, setProduits] = useState<Produit[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'name-asc' | 'name-desc' | 'price-asc' | 'price-desc'>('name-asc');
  
  const { isDark } = useTheme(); 

  useEffect(() => {
    fetchProduits();
  }, []);

  async function fetchProduits() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('produits')
        .select('id_produit, nom, description_courte, prix_unique')
        .eq('est_disponible', true);

      if (error) throw error;
      if (data) setProduits(data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  }

  const processedProduits = produits
    .filter((p) => p.nom.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === 'name-asc') return a.nom.localeCompare(b.nom);
      if (sortOrder === 'name-desc') return b.nom.localeCompare(a.nom);
      if (sortOrder === 'price-asc') return a.prix_unique - b.prix_unique;
      if (sortOrder === 'price-desc') return b.prix_unique - a.prix_unique;
      return 0;
    });

  if (loading) return (
    <View style={[styles.center, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]}>
      <ActivityIndicator size="large" />
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]}>
      <Text style={[styles.headerTitle, { color: isDark ? '#fff' : '#000' }]}>Catalogue CYNA DEV</Text>
      
      <TextInput
        style={[
          styles.searchBar, 
          { 
            backgroundColor: isDark ? '#1e1e1e' : '#fff', 
            color: isDark ? '#fff' : '#000', 
            borderColor: isDark ? '#333' : '#ddd' 
          }
        ]}
        placeholder="Rechercher un produit..."
        placeholderTextColor={isDark ? '#aaa' : '#999'}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <View style={styles.sortContainer}>
        {(['name-asc', 'name-desc', 'price-asc', 'price-desc'] as const).map((order) => (
          <TouchableOpacity 
            key={order} 
            onPress={() => setSortOrder(order)} 
            style={[styles.sortBtn, { backgroundColor: isDark ? '#333' : '#e0e0e0' }]}
          >
            <Text style={{ color: isDark ? '#fff' : '#000', fontSize: 12 }}>
              {order === 'name-asc' ? 'A-Z' : order === 'name-desc' ? 'Z-A' : order === 'price-asc' ? 'Prix ↑' : 'Prix ↓'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={processedProduits}
        renderItem={({ item }) => (
          // Navigation manuelle via router.push pour éviter les conflits CSS
          <TouchableOpacity 
            style={[styles.card, { backgroundColor: isDark ? '#1e1e1e' : '#fff' }]}
            onPress={() => router.push(`/service/${item.id_produit}`)}
          >
            <Text style={[styles.cardTitle, { color: isDark ? '#fff' : '#000' }]}>{item.nom}</Text>
            <Text style={styles.price}>{item.prix_unique.toFixed(2)} €</Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id_produit}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', margin: 20 },
  searchBar: { padding: 15, marginHorizontal: 20, marginBottom: 10, borderRadius: 10, borderWidth: 1 },
  sortContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10, paddingHorizontal: 10 },
  sortBtn: { padding: 10, borderRadius: 5 },
  card: { padding: 20, marginHorizontal: 20, marginVertical: 8, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between' },
  cardTitle: { fontSize: 18 },
  price: { fontWeight: 'bold', color: '#007AFF' }
});