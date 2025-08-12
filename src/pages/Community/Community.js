import {
    Text,
    View,
    ScrollView,
    SafeAreaView,
  } from 'react-native';
import styles from './CommunityStyle.js';
import NavbarMain from '../../components/Navbar/NavbarMain/NavbarMain.js';


const Community = () => {
    return (
        <ScrollView style={styles.community_home}>
        <SafeAreaView>
          <View style={styles}>
          <NavbarMain title='Communities' color={false} search={false}/>
            <Text style={styles.text}>Communities</Text>
          </View>
        </SafeAreaView>
      </ScrollView>
    );
}

export default Community;