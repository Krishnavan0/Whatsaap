import {
  Text,
  View,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import styles from './CallStyle.js';
import CallCard from '../../components/Card/CallCard/CallCard.js';
import NavbarMain from '../../components/Navbar/NavbarMain/NavbarMain.js';



const Call = () => {
  return (
    <ScrollView style={styles.call_home}>
      <SafeAreaView>
        <View style={styles.call}>
          <NavbarMain title='Calls' color={false} search={true} />
          <CallCard name='Rammohan Roy' time='01:23 pm' />
          <CallCard name='Alo Biswas' time='yesterday' />
          <CallCard name='Athena Capulet' time='28/08/2024' />
          <CallCard name='Allen Paris' time='25/08/2024' />
          <CallCard name='Steve Rogers' time='23/08/2024' />
          <CallCard name='Elon Musk' time='25/08/2024' />
          <CallCard name='Will Smith' time='22/08/2024' />
          <CallCard name='Bill Gates' time='17/08/2024' />
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

export default Call;