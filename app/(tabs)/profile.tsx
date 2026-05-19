import React from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';
import {icons} from "@/constants/icons";

const Profile = () => {
    return (
        <View className = "flex-1 bg-primary px-10">
            <View className = "flex justify-center items-center flex-1 flex-col gap-5">
                <Image source = {icons.person} className = "size-10" tintColor = "#fff"></Image>
                <Text className = "text-gray-500 text-base">Profile</Text>
            </View>
        </View>
    );
};

export default Profile;

