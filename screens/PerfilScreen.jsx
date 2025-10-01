import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Image } from 'react-native';

export default function PerfilScreen() {
  const [autorizado, setAutorizado] = useState(true);
  const nombreCompleto = "Alex Joel Lumbi Santillan";
  const saludoBienvenida = "¡Bienvenido!";
  const celular = "0997803599";
  const correo = "alex@gmail.com";

  const InfoRow = ({ assetSource, label, value, isStatus = false }) => (
    <View style={styles.infoCard}>
      <View style={styles.cardHeader}>
        <Image source={assetSource} style={styles.imageIconStyle} />
        <Text style={styles.cardLabel}>{label}</Text>
      </View>
      {isStatus ? (
          <Text style={styles.statusValue}>
              Estado: <Text style={autorizado ? styles.statusAuthorized : styles.statusNotAuthorized}>
                  {autorizado ? 'Autorizado' : 'No autorizado'}
              </Text>
          </Text>
      ) : (
          <Text style={styles.cardValue}>{value}</Text>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
        <Text style={styles.mainTitle}>Información de perfil</Text>
        
        <InfoRow 
            assetSource={require('../assets/5-usuario.png')} 
            label="Nombre completo" 
            value={nombreCompleto} 
        />
        <InfoRow 
        
            assetSource={require('../assets/6-saludo.png')} 
            label="Saludo de bienvenida" 
            value={saludoBienvenida} 
        />
        
        <View style={styles.separator} />
        <Text style={styles.mainTitle}>Mantén actualizada tu información</Text>

        <InfoRow 
            assetSource={require('../assets/8-celular.png')}
            label="Número de celular" 
            value={celular} 
        />
        <InfoRow 
            assetSource={require('../assets/9-correo-electronico.png')} 
            label="Correo electrónico" 
            value={correo} 
        />

        <View style={styles.switchSection}>
            <Text style={styles.mainTitle}>Configuración</Text>
            <View style={styles.switchRow}>
                <View style={styles.cardHeader}>
                    <Image source={require('../assets/7-carpeta-usuario.png')} style={styles.imageIconStyle} /> 
                    <Text style={styles.switchLabel}>Autorización de uso de datos</Text>
                </View>
                <Switch 
                    value={autorizado} 
                    onValueChange={setAutorizado} 
                    trackColor={{ false: "#E0E0E0", true: "#FFD900" }} 
                    thumbColor={autorizado ? "#004A9A" : "#FFFFFF"} 
                />
            </View>
          
            <InfoRow 
                assetSource={require('../assets/7-carpeta-usuario.png')} 
                label="Estado actual de datos" 
                isStatus={true} 
            />
        </View>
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
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginTop: 15,
    marginBottom: 10,
  },

  infoCard: {
    backgroundColor: '#F8F9FA', 
    padding: 15,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  imageIconStyle: {
    width: 24, 
    height: 24,
    resizeMode: 'contain',
    marginRight: 8,
  },
  cardLabel: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },
  cardValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    paddingLeft: 32,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    paddingLeft: 32,
  },
  statusAuthorized: {
    color: '#1EAD43', 
    fontWeight: '700',
  },
  statusNotAuthorized: {
    color: '#DC3545', 
    fontWeight: '700',
  },

  separator: {
    borderBottomWidth: 8,
    borderBottomColor: '#F8F9FA',
    marginHorizontal: -15,
    marginVertical: 10,
  },

  switchSection: {
    marginTop: 10,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA', 
    padding: 15,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  switchLabel: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
});