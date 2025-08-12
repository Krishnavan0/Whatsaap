import {
    Text,
    View,
    ScrollView,
    SafeAreaView,
  } from 'react-native';
import styles from './UpdateStyle.js';
import NavbarMain from '../../components/Navbar/NavbarMain/NavbarMain.js';



const Update = () => {
    return (
        <ScrollView style={styles.update_home}>
        <SafeAreaView>
        <NavbarMain title='Updates' color={false} search={true}/>
          <View style={styles}>
            <Text style={styles.text}>Update</Text>
          </View>
        </SafeAreaView>
      </ScrollView>
    );
}

export default Update;