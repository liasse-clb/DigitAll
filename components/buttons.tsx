import { Text, TouchableHighlight, View, StyleSheet , Dimensions} from "react-native";

// eslint-disable-next-line react/display-name
export default (props) => {
    const buttonStyles=[buttons.btn]
    if(props.duplo){
        buttonStyles.push(buttons.DoubleBtn)
    }
    if(props.igual){
        buttonStyles.push(buttons.btnigual)
    }
    if(props.operate){
        buttonStyles.push(buttons.btnOper)
    }
    if(props.ac){
        buttonStyles.push(buttons.btnAc)
    }
    if(props.back){
        buttonStyles.push(buttons.btnBackSpace)
    }
    return (
        <TouchableHighlight
            onPress={props.aoClicar}
        >
            <Text style={buttonStyles}>{props.label}</Text>
        </TouchableHighlight>
    );
};

export const buttons = StyleSheet.create ({
    btn:{
        fontSize:30,
        height:Dimensions.get("window").width/4,
        width:Dimensions.get("window").width/4,
        padding: 20,
        backgroundColor:"#000",
        color:"#fff",
        borderWidth:1,
        borderColor:"#777",
        textAlign:"center",
    },
    btnigual:{
        color:"#f00"
    },
    btnOper:{
        color:"#0f0"
    },
    btnAc:{
        color:"#ff0",
        backgroundColor:"#ff0"
    },
    btnBackSpace:{
        color:"#0ff"
    },
    DoubleBtn:{
        width:(Dimensions.get("window").width/4)*2,
    },
    }
)