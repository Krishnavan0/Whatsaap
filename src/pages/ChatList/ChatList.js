import {
  ScrollView,
  SafeAreaView,
} from 'react-native';
import styles from './ChatListStyle.js';
import Searchbar from '../../components/Searchbar/Searchbar.js';
import ChatCard from '../../components/Card/ChatCard/ChatCard.js';
import Selector from '../../components/SingleUse/Selector/Selector.js';
import NavbarMain from '../../components/Navbar/NavbarMain/NavbarMain.js';



const Chat = () => {
  return (
    <ScrollView style={styles.chat_home}>
      <SafeAreaView>
          <NavbarMain title='WhatsApp' color={true} search={false} />
          <Searchbar/>
          <Selector/>
          <ChatCard name='Rammohan Roy' message='Recognition to bann Sati Pratha' time='01:23 pm'/>
          <ChatCard name='Alo Biswas' message='Username = alobiswas_2003' time='yesterday'/>
          <ChatCard name='Athena Capulet' message='Hey, Call me later!' time='28/08/2024'/>
          <ChatCard name='Allen Paris' message='Clear my phone' time='25/08/2024'/>
          <ChatCard name='Steve Rogers' message='Where is Adam?' time='23/08/2024'/>
          <ChatCard name='Elon Musk' message='Sir, I need some money' time='25/08/2024'/>
          <ChatCard name='Will Smith' message='You are Awesome Bro!' time='22/08/2024'/>
          <ChatCard name='Bill Gates' message='Hey! Please send the pdf' time='17/08/2024'/>
      </SafeAreaView>
    </ScrollView>
  );
}

export default Chat;