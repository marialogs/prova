import { StyleSheet, View } from 'react-native';
import Produto from './Produto';

export default function Exercicio4() {
    return (
        <View style={styles.container}>
            <Produto nome="Fone de ouvido" preco={99.90} emPromocao={true} />
            <Produto nome="Mouse" preco={49.90} emPromocao={false} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 16 }
});
