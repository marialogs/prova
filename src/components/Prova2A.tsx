import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Prova2A() {
    const [vagas, setVagas] = useState<number>(5);

    const lotada = vagas <= 0;

    function reservarVaga() {
        setVagas((valorAnterior) => valorAnterior - 1);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Vagas disponíveis</Text>
            <Text style={styles.numero}>{vagas}</Text>

            {lotada && <Text style={styles.texto_lotada}>TURMA LOTADA</Text>}

            <Pressable
                onPress={reservarVaga}
                disabled={lotada}>
                <View style={[styles.botao, lotada && styles.cinza]}>
                    <Text style={styles.texto_botao}>Reservar vaga</Text>
                </View>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold'
    },
    numero: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#172554'
    },
    texto_lotada: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'red',
        marginBottom: 10
    },
    botao: {
        backgroundColor: 'blue',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 5,
        marginVertical: 5
    },
    cinza: {
        backgroundColor: 'grey'
    },
    texto_botao: {
        color: 'white',
        fontSize: 20
    }
})
