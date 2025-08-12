import React, { useState } from "react";
import { Text, TouchableHighlight, TextInput, View } from "react-native";
import { Styles, displayModel } from "@/styles/styles";

// eslint-disable-next-line react/display-name
export default (props) => {
    return (
        <View style={displayModel.display}>
            <Text
                style={displayModel.textDisplayOper}
                numberOfLines={1}
            >
                {props.valor}
            </Text>
            <Text
                style={displayModel.textDisplayRes}
                numberOfLines={1}
            >
                {props.res}
            </Text>
        </View>
    );
};
