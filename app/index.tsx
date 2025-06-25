import React, { useState } from "react";
import { Text, SafeAreaView, TouchableHighlight, TextInput, View } from "react-native";
import { Styles } from "@/styles/styles";

export default function Index() {
  const [Operate, setOperate] = useState(0)
  const [Resultado, setResultado] = useState(0)

  const Operar = () => {
    setResultado(eval(Operate))
  }

  return (
    <SafeAreaView
      style={Styles.container}>
      <View style={Styles.display}>
        <Text>Calculadora</Text>
        <TextInput
          style={Styles.displayOperate}
          value={String(Operate)}
          onChangeText={(texto) => { setOperate(texto) }}
          keyboardType="numeric"
        ></TextInput>
        <TextInput
          style={Styles.displayResultado}
          value={String(Resultado)}
          onChangeText={(texto) => { setResultado(texto) }}
          keyboardType="numeric"
        ></TextInput>
      </View>
      <View>
        <TouchableHighlight
          onPress={Operar}
          style={Styles.Btn}>
          <Text>+ Somar</Text>
        </TouchableHighlight>
      </View>
    </SafeAreaView>
  );
}
