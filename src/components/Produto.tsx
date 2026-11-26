import { StyleSheet, Text, View } from 'react-native';

type ProdutoProps = {
    nome: string;
    preco: number;
    emPromocao: boolean;
};

export default function Produto({ nome, preco, emPromocao }: ProdutoProps) {
    return (
        <View style={styles.card}>
            <Text style={styles.nome}>{nome}</Text>
            <Text>Preço: R$ {preco.toFixed(2).replace('.', ',')}</Text>
            {emPromocao && <Text>Promoção de Black Friday</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    card: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 5, padding: 16, marginVertical: 5 },
    nome: { fontSize: 18, fontWeight: 'bold' }
});
