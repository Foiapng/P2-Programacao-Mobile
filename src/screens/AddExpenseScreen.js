import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import { useState } from "react";

import { addExpense } from "../database/database";
import styles from "../styles/styles";

export default function AddExpenseScreen({
  navigation,
}) {
  const [descricao, setDescricao] =
    useState("");

  const [categoria, setCategoria] =
    useState("");

  const [valor, setValor] = useState("");

  const [data, setData] = useState("");

  function saveExpense() {
    if (
      !descricao ||
      !categoria ||
      !valor ||
      !data
    ) {
      Alert.alert(
        "Atenção",
        "Preencha todos os campos."
      );
      return;
    }

    if (Number(valor) <= 0) {
      Alert.alert(
        "Valor inválido",
        "O valor precisa ser maior que zero."
      );
      return;
    }

    addExpense({
      descricao,
      categoria,
      valor: Number(valor),
      data,
    });

    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Descrição
      </Text>

      <TextInput
        style={styles.input}
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Ex: Mercado"
      />

      <Text style={styles.label}>
        Categoria
      </Text>

      <TextInput
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
        placeholder="Ex: Alimentação"
      />

      <Text style={styles.label}>
        Valor
      </Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
        placeholder="Ex: 20.00"
      />

      <Text style={styles.label}>
        Data
      </Text>

      <TextInput
        style={styles.input}
        value={data}
        onChangeText={setData}
        placeholder="03/06/2026"
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={saveExpense}
      >
        <Text style={styles.buttonText}>
          Salvar gasto
        </Text>
      </TouchableOpacity>
    </View>
  );
}