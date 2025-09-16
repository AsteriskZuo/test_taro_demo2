import { Component, PropsWithChildren } from "react";
import { View, Text, Button } from "@tarojs/components";
import { ChatClient, ChatOptions } from "react-native-chat-sdk";

import "./index.css";

export default class Index extends Component<PropsWithChildren> {
  componentDidMount() {}

  componentWillUnmount() {}

  componentDidShow() {}

  componentDidHide() {}

  render() {
    return (
      <View className="index">
        <Text>Hello world!</Text>
        <Button
          onClick={() => {
            ChatClient.getInstance()
              .init(new ChatOptions({ appKey: "sdf", autoLogin: false }))
              .then((value) => {
                console.log("init success", value);
              })
              .catch((e) => {
                console.error("init error", e);
              });
          }}
        >
          Click Me
        </Button>
      </View>
    );
  }
}
