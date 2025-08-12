import React from 'react'
import { Text, View, ScrollView, SafeAreaView } from 'react-native'
import styles from './CallInfoStyle.js';
import NavbarMain from '../../components/Navbar/NavbarMain/NavbarMain.js';
import CallInfoCard from '../../components/Card/CallInfoCard/CallInfoCard.js';
import CallLogCard from '../../components/Card/CallLogCard/CallLogCard.js';

const CallInfo = () => {
  return (
    <ScrollView style={styles.callinfo_home}>
      <SafeAreaView>
      <NavbarMain title='Call Info' color={false} search={false} />
      <CallInfoCard name='Rammohan Roy' status='At Home'/>
      <CallLogCard/>
      <CallLogCard/>
      <CallLogCard/>
      </SafeAreaView>
    </ScrollView>
  )
}

export default CallInfo;
