import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import data from '../data/transacciones.json'; 

export default function HistorialScreen() {
  const renderItem = ({ item }) => {
    const esIngreso = item.monto >= 0;
    const fechaHora = `${item.fecha} - ${new Date().toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', hour12: true })}`;

    return (
      <View style={styles.itemCard}>
        <View style={styles.cardRow}>
            <Text style={styles.description}>{item.descripcion}</Text>
            <Text style={[styles.amount, { color: esIngreso ? styles.COLOR_VERDE : styles.COLOR_ROJO }]}>
                {esIngreso ? '+' : '-'} ${Math.abs(item.monto).toFixed(2)}
            </Text>
        </View>

        <View style={styles.cardRow}>
            <Text style={styles.saldo}>Saldo actual: ${item.saldo_actual.toFixed(2)}</Text>
            <Text style={styles.dateTime}>{fechaHora}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Mi Historial</Text>
      <FlatList
        data={data.transacciones}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  COLOR_PICHINCHA_AZUL: '#004A9A', 
  COLOR_PICHINCHA_GRIS_CLARO: '#F8F9FA',
  COLOR_ROJO: '#DC3545',
  COLOR_VERDE: '#1EAD43', 

  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF', 
    paddingHorizontal: 15,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333333',
    marginTop: 15,
    marginBottom: 20,
    textAlign: 'center', 
  },
  listContainer: {
    paddingBottom: 20,
  },

  itemCard: {
    backgroundColor: '#F8F9FA', 
    padding: 15,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  description: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333333',
    flexShrink: 1, 
    marginRight: 10,
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
  },
  saldo: {
    fontSize: 13,
    color: '#6c757d',
  },
  dateTime: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6c757d',
  },
});
