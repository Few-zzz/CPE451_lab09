// import React, { useState } from "react";
// import { View, Text, Switch, Button, Alert, StyleSheet } from "react-native";
// import { AirbnbRating, CheckBox } from "@rneui/themed";

// const UncontrolledForm = () => {
//   const [rating, setRating] = useState(3);
//   const [isAgreed, setIsAgreed] = useState(false);
//   const [gender, setGender] = useState();
//   const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(false);

//   const handleSubmit = () => {
//     const message = `คะแนน: ${rating}\nยอมรับเงื่อนไข: ${isAgreed ? "ใช่" : "ไม่"}\nเพศ: ${gender}\nการแจ้งเตือน: ${isNotificationsEnabled ? "เปิด" : "ปิด"}`;

//     Alert.alert("ส่งข้อมูลสำเร็จ", message, [{ text: "ตกลง" }]);

//     console.log({ rating, isAgreed, gender, isNotificationsEnabled });
//   };

//   return (
//     <View style={styles.container}>
//       <AirbnbRating onFinishRating={setRating} defaultRating={rating} />

//       <CheckBox title="ยอมรับเงื่อนไข" checked={isAgreed} onPress={() => setIsAgreed(!isAgreed)}/>

//       <CheckBox title="ชาย" checked={gender === "male"} onPress={() => setGender("male")} checkedIcon="dot-circle-o" uncheckedIcon="circle-o"/>
//       <CheckBox title="หญิง"checked={gender === "female"} onPress={() => setGender("female")} checkedIcon="dot-circle-o" uncheckedIcon="circle-o"/>

//       <View style={styles.switchRow}>
//         <Text>เปิดแจ้งเตือน: </Text>
//         <Switch value={isNotificationsEnabled} onValueChange={setIsNotificationsEnabled}/>
//       </View>

//       <Button title="Submit" onPress={handleSubmit} color="#328463" />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   switchRow: { flexDirection: "row", alignItems: "center", marginVertical: 10 },
// });

// export default UncontrolledForm;

import React from 'react';
import { View, Text, Switch, Button, Alert, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { AirbnbRating, CheckBox } from '@rneui/themed';
const ControlledForm = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      rating: 3,
      isAgreed: false,
      gender: null,
      isNotificationsEnabled: false,
    }
  });

  const onSubmit = data => {
    Alert.alert(
      "ส่งข้อมูลสำเร็จ (RHF)",
      `คะแนน: ${data.rating}\n` +
      `ยอมรับเงื่อนไข: ${data.isAgreed ? "ใช่" : "ไม่"}\n` +
      `เพศ: ${data.gender || "ไม่ได้ระบุ"}\n` +
      `การแจ้งเตือน: ${data.isNotificationsEnabled ? "เปิด" : "ปิด"}`,
      [{ text: "ตกลง" }]
    );
    console.log(data);
  };

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="rating"
        render={({ field: { onChange, value } }) => (
          <AirbnbRating onFinishRating={onChange} defaultRating={value} />
        )}
      />

      <Controller
        control={control}
        name="isAgreed"
        render={({ field: { onChange, value } }) => (
          <CheckBox title="ยอมรับเงื่อนไข" checked={value} onPress={() => onChange(!value)} />
        )}
      />

      <Controller
        control={control}
        name="gender"
        render={({ field: { onChange, value } }) => (
          <View>
            <CheckBox title="ชาย" checked={value === 'male'} onPress={() => onChange('male')} checkedIcon="dot-circle-o" uncheckedIcon="circle-o" />
            <CheckBox title="หญิง" checked={value === 'female'} onPress={() => onChange('female')} checkedIcon="dot-circle-o" uncheckedIcon="circle-o" />
          </View>
        )}
      />

      <Controller
        control={control}
        name="isNotificationsEnabled"
        render={({ field: { onChange, value } }) => (
          <View style={styles.switchContainer}>
            <Text>เปิดแจ้งเตือน:</Text>
            <Switch value={value} onValueChange={onChange} />
          </View>
        )}
      />

      <Button title="Submit (RHF)" onPress={handleSubmit(onSubmit)} color="#2089dc" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  switchContainer: { flexDirection: "row", alignItems: "center", marginVertical: 10}
});
export default ControlledForm;