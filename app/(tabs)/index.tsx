import { Image } from 'expo-image';
import { Platform, StyleSheet, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  // 19 small images
  const smallImages = Array.from({ length: 19 });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ParallaxScrollView
        headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
        headerImage={
          <Image
            source={require('./images/commandCouncil.jpg')}
            style={styles.headerImage}
            contentFit="contain"
          />
        }>

        {/* TITLE */}
        <ThemedView style={styles.titleContainer}>
          <ThemedText
            type="title"
            style={{
              fontFamily: Fonts.rounded,
            }}>
            MEET THE COMMANDER 
          </ThemedText>
        </ThemedView>

        {/* DESCRIPTION */}
        <ThemedText>
          The commader in person of CDT MAJ RU Okon, is a student of mechatronic
          engineering from the school of engineering, who is a profound lover of
          education, discipline and service
        </ThemedText>

        {/* BIG MIDDLE IMAGE */}
        <View style={styles.middleImageContainer}>
          <Image
            source={require('./images/theCommander.jpg')}
            style={styles.middleImage}
            contentFit="cover"
          />
        </View>
        
         <ThemedText
            type="title"
            style={{
              fontFamily: Fonts.rounded,
            }}>
            WORDS FROM THE COMMANDER
          </ThemedText>
          
        <ThemedText>
          We as a paramilitary organisation have always placed alot of core value to
          the society, humanity and general development all round, we have
          helped to support the security architecture of the school, making it
          bearable for our common student, and we urged all student to stick to
          their core value in learning inside the college and abstain from all 
        </ThemedText>  
        
        <ThemedText
            type="title"
            style={{
              backgroundColor: 'green',
              color: 'red',
              fontSize: 23,
              fontWeight: ' bold',  
              fontFamily: Fonts.rounded,
            }}>
            GALLERY 
          </ThemedText>
          
          <Image
            source={require('./images/popColorParty.jpg')}
            style={styles.middleImage}
            contentFit="cover"
          />
          
          <Image
            source={require('./images/officersAfterPop.jpg')}
            style={styles.middleImage}
            contentFit="cover"
          />
          
          < Image
            source={require('./images/jointParamilitary2.jpg')}
            style={styles.middleImage}
            contentFit="cover"
          />

        {/* SMALL IMAGE GRID */}
        <View style={styles.gridContainer}>
          {smallImages.map((_, index) => (
            <Image
              key={index}
              source={require('./images/theCommander.jpg')}
              style={styles.smallImage}
              contentFit="cover"
            />
          ))}
        </View>

        {/* COLLAPSIBLES */}
        <Collapsible title="File-based routing">
          <ThemedText>
            This app has two screens:{' '}
            <ThemedText type="defaultSemiBold">
              app/(tabs)/index.tsx
            </ThemedText>{' '}
            and{' '}
            <ThemedText type="defaultSemiBold">
              app/(tabs)/explore.tsx
            </ThemedText>
          </ThemedText>

          <ExternalLink href="https://docs.expo.dev/router/introduction">
            <ThemedText type="link">Learn more</ThemedText>
          </ExternalLink>
        </Collapsible>

      </ParallaxScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  headerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    bottom: 0,
  },

  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },

  middleImageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },

  middleImage: {
    width: 250,
    height: 250,
    borderRadius: 20,
  },

  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 20,
  },

  smallImage: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: 12,
  },
});