import { StyleSheet } from "react-native";


export const Styles = StyleSheet.create ({
    container:{
        flex:1,
        justifyContent:"flex-start",
        alignItems:"center"
    }, 
    buttonss:{
        flexDirection:"row",
        flexWrap:"wrap",
    },
    }
)

export const displayModel = StyleSheet.create ({
    display:{
        flex:1,
        padding:20,
        justifyContent:"center",
        alignItems:"flex-end",
        backgroundColor:"#444",
        width:"100%",
    },
    textDisplayRes:{
        fontSize:50,
        color:"#fff",
    },
    textDisplayOper:{
        fontSize:25,
        color:"#fff",
    },
})