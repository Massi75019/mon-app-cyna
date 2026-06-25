import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [panier, setPanier] = useState<any[]>([]);

  // Charger le panier au démarrage
  useEffect(() => {
    const loadCart = async () => {
      const savedCart = await AsyncStorage.getItem('cart');
      if (savedCart) setPanier(JSON.parse(savedCart));
    };
    loadCart();
  }, []);

  // Sauvegarder dès que le panier change
  useEffect(() => {
    AsyncStorage.setItem('cart', JSON.stringify(panier));
  }, [panier]);

  const ajouterAuPanier = (produit: any) => {
    setPanier(prev => [...prev, produit]);
  };

  const retirerDuPanier = (id: string) => {
    setPanier(prev => prev.filter(item => item.id_produit !== id));
  };

  return (
    <CartContext.Provider value={{ panier, ajouterAuPanier, retirerDuPanier }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);