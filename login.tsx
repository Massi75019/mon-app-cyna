import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { supabase } from '../../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // Ajout d'un état de chargement pour l'UX
  const router = useRouter();

  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    setLoading(false);
    if (error) {
      Alert.alert('Erreur', error.message);
    } else {
      // Pas besoin de redirection manuelle ici, 
      // le _layout.tsx s'en chargera automatiquement grâce au onAuthStateChange !
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connexion CYNA DEV</Text>
      
      <TextInput 
        style={styles.input} 
        placeholder="Email" 
        value={email} 
        onChangeText={setEmail} 
        autoCapitalize="none"
        keyboardType="email-address"
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Mot de passe" 
        value={password} 
        secureTextEntry 
        onChangeText={setPassword} 
      />

      <View style={{ marginBottom: 15 }}>
        <Button 
          title={loading ? "Connexion..." : "Se connecter"} 
          onPress={signInWithEmail} 
          disabled={loading}
        />
      </View>
      
      <TouchableOpacity onPress={() => router.push('/auth/register')}>
        <Text style={styles.link}>Pas encore de compte ? S'inscrire</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#007AFF' },
  input: { 
    borderWidth: 1, 
    borderColor: '#ddd', 
    padding: 15, 
    marginBottom: 15, 
    borderRadius: 12,
    fontSize: 16
  },
  link: { 
    textAlign: 'center', 
    color: '#007AFF', 
    fontSize: 16,
    marginTop: 10 
  }
});