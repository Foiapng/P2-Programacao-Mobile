import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from "react-native";

import { useEffect, useState } from "react";

import ExpenseItem from "../components/ExpenseItem";
import { getExpenses } from "../database/database";
import styles from "../styles/styles";

export default function HomeScreen({
  navigation,
}) {
  const [expenses, setExpenses] = useState([]);

  function loadData() {
    const data = getExpenses();
    setExpenses(data);
  }

  useEffect(() => {
    const unsubscribe =
      navigation.addListener("focus", () => {
        loadData();
      });

    return unsubscribe;
  }, [navigation]);

  const total = expenses.reduce(
    (acc, item) => acc + Number(item.valor),
    0
  );

  return (
    <View style={styles.container}>
      <View style={styles.resumeCard}>
        <Text style={styles.resumeTitle}>
          Total gasto
        </Text>

        <Text style={styles.resumeValue}>
          R$ {total.toFixed(2)}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.newButton}
        onPress={() =>
          navigation.navigate("Novo Gasto")
        }
      >
        <Text style={styles.buttonText}>
          + Registrar gasto
        </Text>
      </TouchableOpacity>

      <FlatList
        data={expenses}
        keyExtractor={(item) =>
          item.id.toString()
        }
        renderItem={({ item }) => (
          <ExpenseItem item={item} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}