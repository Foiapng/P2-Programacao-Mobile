import { View, Text } from "react-native";
import styles from "../styles/styles";

export default function ExpenseItem({ item }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardStripe} />

      <View style={styles.cardContent}>
        <Text style={styles.description}>
          {item.descricao}
        </Text>

        <Text style={styles.category}>
          {item.categoria}
        </Text>

        <Text style={styles.value}>
          R$ {Number(item.valor).toFixed(2)}
        </Text>

        <Text style={styles.date}>
          {item.data}
        </Text>
      </View>
    </View>
  );
}