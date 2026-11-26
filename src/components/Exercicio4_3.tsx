import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Exercicio6() {
    const [mostrarDetalhes, setMostrarDetalhes] = useState(false);

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Fone de ouvido</Text>
            <Button
                title={mostrarDetalhes ? 'Ocultar detalhes' : 'Mostrar detalhes'}
                onPress={() => setMostrarDetalhes(anterior => !anterior)}
            />
            {mostrarDetalhes && (
                <Text style={styles.descricao}>Fone de ouvido sem fio com conexão Bluetooth e bateria recarregável.</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 16 },
    titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
    descricao: { fontSize: 16, marginTop: 12 }
});
