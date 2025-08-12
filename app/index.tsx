import React, { useState } from "react";
import { Text, SafeAreaView, TouchableHighlight, TextInput, View } from "react-native";
import { Styles } from "@/styles/styles";
import Display from "@/components/display";
import Btn from "@/components/buttons";

let states = {
  valorTela:"",
  resultado: 0,
  operado:false,
  ponto:false
}

export default function Index() {
  const [Vtela, setVtela] = useState(states.valorTela)
  const [Vres, setVres] = useState(states.resultado)

const addDigito = (d) => {

  if(d === "." && !states.ponto){
    states.ponto = true 
    states.operado = false 
  } else if(d === "." && states.ponto){
      return 
  }

  if(d === "+" || d === "-" || d === "/" || d === "*") {
    states.ponto = false
  }

  if((d === "+" || d === "-" || d === "/" || d === "*") && states.operado){
    states.ponto = false
    states.valorTela = states.resultado
    states.resultado =  0
    states.ponto = false
  }
  states.valorTela = states.valorTela + d
  setVtela(states.valorTela)
  setVres(states.resultado)
  states.operado = false
}

const limparTela = () =>{
  states={
    valorTela:"",
    resultado:0,
    operado:false,
    ponto:false,
  }
  setVtela(states.valorTela)
  setVres(states.resultado)
}

const opera = (d) => {
  if(d === "ac"){
    limparTela()
    return
  }
  if(d === "back"){
    states.valorTela=Vtela.substring(0,(Vtela.length-1))
    setVtela(states.valorTela)
    return
  }
  try{
    states.resultado=eval(states.valorTela)
    states.operado=true
    setVres(states.resultado)
  }catch{
    states.resultado = "erro"
    states.operado = true
    setVres(states.resultado)
  }
}

  return (
    <SafeAreaView
      style={Styles.container}>
        <Display valor={Vtela} res={Vres} />
      <View style={Styles.buttonss}>
        <Btn label="ac" btnAc aoClicar={()=>{opera("ac")}}></Btn>
        <Btn label="("aoClicar={()=>{addDigito("(")}}></Btn>
        <Btn label=")"aoClicar={()=>{addDigito(")")}}></Btn>
        <Btn label="/" operate aoClicar={()=>{addDigito("/")}}></Btn>
        <Btn label="7" aoClicar={()=>{addDigito("7")}}></Btn>
        <Btn label="8" aoClicar={()=>{addDigito("8")}}></Btn>
        <Btn label="9" aoClicar={()=>{addDigito("9")}}></Btn>
        <Btn label="*" operate aoClicar={()=>{addDigito("*")}}></Btn>
        <Btn label="4" aoClicar={()=>{addDigito("4")}}></Btn>
        <Btn label="5" aoClicar={()=>{addDigito("5")}}></Btn>
        <Btn label="6" aoClicar={()=>{addDigito("6")}}></Btn>
        <Btn label="-" operate aoClicar={()=>{addDigito("-")}}></Btn>
        <Btn label="3" aoClicar={()=>{addDigito("3")}}></Btn>
        <Btn label="2" aoClicar={()=>{addDigito("2")}}></Btn>
        <Btn label="1" aoClicar={()=>{addDigito("1")}}></Btn>
        <Btn label="+" operate aoClicar={()=>{addDigito("+")}}></Btn>
        <Btn label="0" aoClicar={()=>{addDigito("0")}}></Btn>
        <Btn label="." aoClicar={()=>{addDigito(".")}}></Btn>
        <Btn label="↤" back aoClicar={()=>{opera("back")}}></Btn>
        <Btn label="=" igual aoClicar={()=>{opera("=")}}></Btn>
      </View>
    </SafeAreaView>
  );
}
