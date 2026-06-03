import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import AddExpenseScreen from "../screens/AddExpenseScreen";

const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Controle de Gastos"
          component={HomeScreen}
          
        />

        <Stack.Screen
          name="Novo Gasto"
          component={AddExpenseScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}