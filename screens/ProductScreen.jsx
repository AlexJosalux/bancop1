import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import data from '../data/transacciones.json';

export default function ProductScreen() {
  const cuentasMap = new Map();

  data.transacciones.forEach((item) => {
    if (!cuentasMap.has(item.numero_cuenta)) {
      cuentasMap.set(item.numero_cuenta, {
        numero: item.numero_cuenta,
        titular: item.titular, 
        saldo: item.saldo_actual,
      });
    }
  });

  let cuentas = Array.from(cuentasMap.values());
  const CUENTAS_REQUERIDAS = 5;
  
  if (cuentas.length < CUENTAS_REQUERIDAS) {
    const numParaCompletar = CUENTAS_REQUERIDAS - cuentas.length;
    
    for (let i = 0; i < numParaCompletar; i++) {
      cuentas.push({
        numero: `9999${(i + 1).toString().padStart(4, '0')}`, 
        titular: `Cuenta Adicional ${i + 1}`, 
        saldo: (2000 + (i * 100) + Math.random() * 50).toFixed(2), 
      });
    }
  }

  cuentas = cuentas.slice(0, CUENTAS_REQUERIDAS);

  const mostrarInfo = (cuenta) => {
    Alert.alert(`Detalle de ${cuenta.titular}`, 
      `Nro. Cuenta: ${cuenta.numero}\nSaldo: $${cuenta.saldo}`
    );
  };

  const renderItem = ({ item, index }) => {
    const isPrincipal = index === 0; 
    const numeroVisible = item.numero.slice(-4); 
    const accountDisplayTitle = item.titular.includes('Adicional') ? item.titular : 'PRINCIPAL';
    
    return (
      <TouchableOpacity 
        style={styles.itemCard} 
        onPress={() => mostrarInfo(item)} 
      >
        <View style={styles.cardHeader}>
            {isPrincipal && <Text style={styles.starIcon}>⭐</Text>}
            <Text style={styles.accountTitle}>
                {accountDisplayTitle} 
            </Text>
            <Text style={styles.accountNumber}>
                Nro. XXXX{numeroVisible}
            </Text>
        </View>

        <View style={styles.cardBody}>
            <View>
                <Text style={styles.saldoValue}>${item.saldo}</Text>
                <Text style={styles.saldoLabel}>Saldo disponible</Text>
            </View>
            <Text style={styles.arrowIcon}>›</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Mis productos</Text>
      <Text style={styles.subtitle}>Tienes {cuentas.length} producto{cuentas.length !== 1 ? 's' : ''}</Text>
      <Text style={styles.sectionHeader}>Mis cuentas</Text>

      <FlatList
        data={cuentas}
        keyExtractor={(item) => item.numero}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  COLOR_PICHINCHA_AZUL: '#004A9A', 
  COLOR_PICHINCHA_GRIS_CLARO: '#F8F9FA',
  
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
  },
  subtitle: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 10,
    marginTop: 5,
  },
  listContainer: {
    paddingBottom: 20,
  },
  
  itemCard: {
    backgroundColor: '#F8F9FA', 
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    paddingBottom: 8,
    marginBottom: 8,
  },
  starIcon: {
    fontSize: 16,
    marginRight: 5,
  },
  accountTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333333',
    marginRight: 10,
  },
  accountNumber: {
    fontSize: 14,
    color: '#6c757d',
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  saldoValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
  },
  saldoLabel: {
    fontSize: 12,
    color: '#6c757d',
    marginTop: 2,
  },
  arrowIcon: {
    fontSize: 22,
    fontWeight: '300',
    color: '#004A9A',
  },
});