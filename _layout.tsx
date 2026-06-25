import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useCart } from '../../context/CartContext'; // Import du contexte panier
import { useTheme } from '../../context/ThemeContext';

export default function TabLayout() {
  const { isDark } = useTheme();
  const { panier } = useCart(); // Récupération du panier pour le badge

  return (
    <Tabs 
      screenOptions={{ 
        headerShown: false,
        tabBarStyle: { 
          backgroundColor: isDark ? '#121212' : '#ffffff',
          borderTopColor: isDark ? '#333' : '#ddd',
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8e8e93',
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Accueil', 
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="catalogue" 
        options={{ 
          title: 'Catalogue', 
          tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="devis" 
        options={{ 
          title: 'Mes Devis',
          tabBarIcon: ({ color }) => <Ionicons name="document-text" size={24} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="panier" 
        options={{ 
          title: 'Panier', 
          tabBarIcon: ({ color }) => <Ionicons name="cart" size={24} color={color} />,
          // Affichage dynamique du badge si le panier n'est pas vide
          tabBarBadge: panier.length > 0 ? panier.length : undefined,
        }} 
      />
      <Tabs.Screen 
        name="profil" 
        options={{ 
          title: 'Profil', 
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} /> 
        }} 
      />
    </Tabs>
  );
}