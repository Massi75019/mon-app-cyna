import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext'; // Import du panier
import { useTheme } from '../../context/ThemeContext';
import { supabase } from '../../lib/supabase';

interface ProduitDetails {
  nom: string;
  description_courte: string;
  prix_unique: number;
}

export default function ServiceDetail() {
  const { id } = useLocalSearchParams();
  const { isDark } = useTheme();
  const { ajouterAuPanier } = useCart(); // Accès à la fonction d'ajout
  
  const [produit, setProduit] = useState<ProduitDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (id) fetchDetails();
  }, [id]);

  async function fetchDetails() {
    setLoading(true);
    const { data, error } = await supabase
      .from('produits')
      .select('nom, description_courte, prix_unique')
      .eq('id_produit', id)
      .single();

    if (data) setProduit(data);
    setLoading(false);
  }

  // Ajout au panier
  const handleAddToCart = () => {
    if (produit) {
      ajouterAuPanier({ ...produit, id_produit: id });
      Alert.alert("Succès", `${produit.nom} a été ajouté au panier !`);
    }
  };

  async function handleRequestQuote() {
    setIsSubmitting(true);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      Alert.alert("Connexion requise", "Vous devez être connecté pour demander un devis.");
      setIsSubmitting(false);
      return;
    }

    const { error } = await supabase.from('devis').insert({
      user_id: user.id,
      produit_id: id,
      statut: 'en attente'
    });

    if (error) {
      Alert.alert("Erreur", "Impossible d'envoyer la demande. Réessayez plus tard.");
    } else {
      Alert.alert("Succès", "Votre demande de devis a bien été envoyée !");
    }
    setIsSubmitting(false);
  }

  if (loading) return (
    <View style={[styles.center, { backgroundColor: isDark ? '#121212' : '#fff' }]}>
      <ActivityIndicator size="large" color="#007AFF" />
    </View>
  );
  
  if (!produit) return (
    <View style={[styles.center, { backgroundColor: isDark ? '#121212' : '#fff' }]}>
      <Text style={{ color: isDark ? '#fff' : '#000' }}>Service non trouvé.</Text>
    </View>
  );

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Détails', 
          headerShown: true,
          headerStyle: { backgroundColor: isDark ? '#121212' : '#fff' },
          headerTitleStyle: { color: isDark ? '#fff' : '#000' }
        }} 
      />

      <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#fff' }]} edges={['bottom']}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={[styles.title, { color: isDark ? '#fff' : '#1a1a1a' }]}>{produit.nom}</Text>
          <Text style={[styles.description, { color: isDark ? '#ccc' : '#666' }]}>{produit.description_courte}</Text>
          
          <View style={[styles.footer, { borderTopColor: isDark ? '#333' : '#eee' }]}>
            <Text style={styles.price}>{produit.prix_unique.toFixed(2)} €</Text>
            
            {/* Bouton Panier */}
            <TouchableOpacity style={styles.cartButton} onPress={handleAddToCart}>
              <Text style={styles.buttonText}>Ajouter au panier</Text>
            </TouchableOpacity>

            {/* Bouton Devis */}
            <TouchableOpacity 
              style={[styles.button, isSubmitting && { opacity: 0.7 }]} 
              onPress={handleRequestQuote}
              disabled={isSubmitting}
            >
              <Text style={styles.buttonText}>
                {isSubmitting ? 'Envoi en cours...' : 'Demander un devis'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginTop: 10 },
  description: { fontSize: 16, marginVertical: 20, lineHeight: 24 },
  footer: { marginTop: 30, borderTopWidth: 1, paddingTop: 20 },
  price: { fontSize: 24, fontWeight: 'bold', color: '#007AFF', marginBottom: 20 },
  button: { backgroundColor: '#007AFF', paddingVertical: 18, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
  cartButton: { backgroundColor: '#28a745', paddingVertical: 18, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});