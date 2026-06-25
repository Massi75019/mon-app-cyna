import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Platform, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext'; // Import du contexte global
import { supabase } from '../../lib/supabase';

export default function MesDevis() {
  const [devis, setDevis] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // Utilisation du thème global
  const { isDark } = useTheme();

  const fetchDevis = useCallback(async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data, error } = await supabase
        .from('devis')
        .select('*, produits(nom)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (data) setDevis(data);
      if (error) console.error("Erreur chargement:", error);
    }
    setLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchDevis();
    }, [fetchDevis])
  );

  async function deleteDevis(id: string) {
    const { error } = await supabase.from('devis').delete().eq('id', id);
    if (error) {
      Alert.alert("Erreur", "Impossible de supprimer : " + error.message);
    } else {
      setDevis(prev => prev.filter(item => item.id !== id));
    }
  }

  const handleDeletePress = (id: string) => {
    Alert.alert("Supprimer", "Voulez-vous annuler ce devis ?", [
      { text: "Non", style: "cancel" },
      { text: "Oui", style: "destructive", onPress: () => deleteDevis(id) }
    ]);
  };

  if (loading) return <ActivityIndicator style={{ flex: 1, backgroundColor: isDark ? '#121212' : '#f5f5f5' }} size="large" />;

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]}>
      <Text style={[styles.header, { color: isDark ? '#fff' : '#000' }]}>Mes demandes de devis</Text>
      
      <FlatList
        data={devis}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchDevis} tintColor={isDark ? '#fff' : '#000'} />}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: isDark ? '#1e1e1e' : '#fff' }]}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.productName, { color: isDark ? '#fff' : '#000' }]}>{item.produits?.nom || 'Produit inconnu'}</Text>
                <Text style={[styles.status, { color: isDark ? '#aaa' : '#666' }]}>Statut : {item.statut}</Text>
              </View>
              
              <Pressable 
                onPress={() => handleDeletePress(item.id)}
                style={({ pressed }) => [
                  styles.deleteButton,
                  { opacity: pressed ? 0.5 : 1 }
                ]}
              >
                <Ionicons name="trash" size={28} color="#ff3b30" />
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={[styles.empty, { color: isDark ? '#555' : '#999' }]}>Aucune demande en cours.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  card: { padding: 20, borderRadius: 10, marginBottom: 10, elevation: 3 },
  row: { flexDirection: 'row', alignItems: 'center' },
  productName: { fontSize: 18, fontWeight: '600' },
  status: { marginTop: 5 },
  empty: { textAlign: 'center', marginTop: 50 },
  deleteButton: { 
    padding: 15, 
    marginLeft: 15,
    borderRadius: 8,
    ...Platform.select({
      web: { cursor: 'pointer' },
    })
  }
});