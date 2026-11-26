import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function Exercicio5() {
    const [nome, setNome] = useState('');

    return (
        <View style={styles.container}>
            <Text>Nome do aluno</Text>
            <TextInput
                style={styles.campo}
                placeholder="Digite seu nome"
                value={nome}
                onChangeText={setNome}
            />
            <Text style={styles.mensagem}>Bem-vindo(a), {nome}!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 16 },
    campo: { borderWidth: 1, borderColor: '#64748b', borderRadius: 5, padding: 10, marginVertical: 10 },
    mensagem: { fontSize: 18 }
});
