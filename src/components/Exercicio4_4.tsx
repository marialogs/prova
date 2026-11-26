import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Exercicio7() {
    const [email, setEmail] = useState('');
    const [valido, setValido] = useState<boolean | null>(null);

    function validar() {
        setValido(email.trim() !== '' && email.includes('@'));
    }

    return (
        <View style={styles.container}>
            <Text>E-mail</Text>
            <TextInput
                style={[styles.campo, valido === false && styles.campoErro]}
                placeholder="Digite seu e-mail"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
            />
            <Button title="Validar" onPress={validar} />
            {valido !== null && (
                <Text style={[styles.mensagem, valido === false && styles.erro]}>
                    {valido ? 'E-mail aceito' : 'Digite um e-mail válido'}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 16 },
    campo: { borderWidth: 1, borderColor: '#64748b', borderRadius: 5, padding: 10, marginVertical: 10 },
    campoErro: { borderColor: 'red' },
    mensagem: { marginTop: 10, fontSize: 16 },
    erro: { color: 'red' }
});
