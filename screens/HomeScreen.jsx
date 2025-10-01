import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={{ uri: 'https://iconape.com/wp-content/files/dt/364074/png/banco-pichincha-nuevo-horizontal-logo.png' }}
            style={styles.logo}
          />
        </View>
        <Text style={styles.lastLogin}>Último ingreso 30 Sep. 25 / 12:00h</Text>
      </View>

      <View style={styles.productsSection}>
        <Text style={styles.sectionTitle}>Mis productos</Text>
        <View style={styles.mainProductCard}>
          <View>
            <Text style={styles.mainProductTitle}>PRINCIPAL</Text>
            <Text style={styles.mainProductDetail}>Nro. 220232XXXX</Text>
          </View>
          <View style={styles.saldoContainer}>
            <Text style={styles.eyeIcon}>👁</Text> 
            <Text style={styles.saldoText}>Saldo disponible</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.yellowButton} onPress={() => Alert.alert('Información de Cuentas', 'Alex Lumbi')}
        >
          <Text style={styles.buttonText}>Ver todas mis cuentas</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.operationsSection}>
        <Text style={styles.sectionTitle}>Operaciones</Text>
        <View style={styles.operationsGrid}>
          <TouchableOpacity style={styles.opItem} onPress={() => Alert.alert('Transferir Dinero')}>
            <Image source={require('../assets/1-transferir-dinero.png')} style={styles.icon} />
            <Text style={styles.opText}>Transferir Dinero</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.opItem} onPress={() => Alert.alert('Pagar Servicios')}>
            <Image source={require('../assets/2-pagar.png')} style={styles.icon} />
            <Text style={styles.opText}>Pagar Servicios</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.opItem} onPress={() => Alert.alert('Pagar Tarjetas')}>
            <Image source={require('../assets/3-tarjeta-bancaria.png')} style={styles.icon} /> 
            <Text style={styles.opText}>Pagar Tarjetas</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.opItem} onPress={() => Alert.alert('Todas las operaciones')}>
            <Image source={require('../assets/4-opciones.png')} style={styles.icon} /> 
            <Text style={styles.opText}>Todas las operaciones</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', 
  },
  header: {
    paddingTop: 10,
    paddingHorizontal: 15,
    backgroundColor: '#F8F9FA',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  logoContainer: {
    marginBottom: 5,
  },
  logo: { 
    width: '50%', 
    height: 40, 
    resizeMode: 'contain', 
    marginBottom: 5,
  },
  lastLogin: {
    fontSize: 12,
    color: '#6c757d',
    marginBottom: 10,
  },


  productsSection: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 10,
  },
  mainProductCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  mainProductTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
  },
  mainProductDetail: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 2,
  },
  saldoContainer: {
    alignItems: 'flex-end',
  },
  eyeIcon: {
    fontSize: 18,
    color: '#004A9A',
    marginBottom: 5,
  },
  saldoText: {
    fontSize: 12,
    color: '#6c757d',
  },

  yellowButton: {
    backgroundColor: '#FFD900', 
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 2, 
  },
  buttonText: {
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
    color: '#333333',
  },

  operationsSection: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 8, 
    borderTopColor: '#F8F9FA',
  },
  operationsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    marginTop: 5,
  },
  opItem: {
    alignItems: 'center',
    width: '23%', 
    marginVertical: 10,
  },
  icon: { 
    width: 50, 
    height: 50, 
    marginBottom: 5,
  },
  opText: {
    fontSize: 11,
    textAlign: 'center',
    color: '#333333',
    fontWeight: '500',
  },
});