import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext'; // Import du hook de thème

export default function Index() {
  const { isDark } = useTheme();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]} edges={['top', 'bottom']}>
        <View style={[styles.header, { backgroundColor: isDark ? '#1e1e1e' : '#fff', borderBottomColor: isDark ? '#333' : '#ddd' }]}>
          <Text style={[styles.title, { color: isDark ? '#fff' : '#333' }]}>CYNA DEV</Text>
        </View>
        
        <View style={styles.content}>
          <Text style={[styles.welcomeText, { color: isDark ? '#aaa' : '#666' }]}>Bienvenue sur votre application mobile !</Text>
          
          <Link href="/catalogue" style={styles.link} asChild>
            <Text style={styles.linkText}>Voir le catalogue</Text>
          </Link>
        </View>
        
        {/* La StatusBar s'adapte automatiquement au thème */}
        <StatusBar style={isDark ? 'light' : 'dark'} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: 16,
  },
  link: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    overflow: 'hidden',
  },
  linkText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  }
});