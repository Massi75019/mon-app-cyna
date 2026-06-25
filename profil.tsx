import { User } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Switch, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext'; // Import du hook de thème
import { supabase } from '../../lib/supabase';

export default function Profil() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { isDark, toggleTheme } = useTheme(); // Accès au contexte global

  useEffect(() => {
    async function getProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    }
    getProfile();
  }, []);

  if (loading) {
    return <ActivityIndicator style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]}>
      <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>Mon Profil</Text>
      
      {user ? (
        <View style={styles.infoContainer}>
          <Text style={[styles.label, { color: isDark ? '#aaa' : '#666' }]}>Email :</Text>
          <Text style={[styles.value, { color: isDark ? '#fff' : '#000' }]}>{user.email}</Text>
        </View>
      ) : (
        <Text style={{ color: isDark ? '#fff' : '#000' }}>Aucun utilisateur connecté</Text>
      )}

      {/* Switch pour basculer le thème */}
      <View style={styles.themeRow}>
        <Text style={{ color: isDark ? '#fff' : '#000', fontSize: 16 }}>Mode Sombre</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>

      <Button 
        title="Se déconnecter" 
        onPress={async () => {
          await supabase.auth.signOut();
        }} 
        color="#ff3b30"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  infoContainer: { marginBottom: 30, alignItems: 'center' },
  themeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 30, gap: 15 },
  label: { fontSize: 16 },
  value: { fontSize: 18, fontWeight: '600' }
});