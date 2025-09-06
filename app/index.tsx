import { colors } from '@/contants/colors';
import { Delete } from 'lucide-react-native';
import { useState } from 'react';
import { Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


const screenWidth = Dimensions.get('window').width
const allowedChars = '0123456789*#';

const Home = () => {

  const [numberInPut, setNumberInPut] = useState('');

  return (

    <View style={styles.container}>
      <TextInput
        onChangeText={(text) => {
          const filtered = text.split('').filter(c => allowedChars.includes(c)).join('');
          setNumberInPut(filtered);
        }}
        keyboardType='phone-pad'
        maxLength={20}
        value={numberInPut}

        style={styles.input} />

      <View style={{
        marginTop: 50,
        flex: 1,
        gap: 15,
      }}>
        <View style={styles.numberContainer}>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '1')
            }}
          ><Text style={styles.number}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '2')
            }}
          ><Text style={styles.number}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '3')
            }}
          ><Text style={styles.number}>3</Text>
          </TouchableOpacity>

        </View>

        <View style={styles.numberContainer}>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '3')
            }}
          ><Text style={styles.number}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '4')
            }}
          ><Text style={styles.number}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '5')
            }}
          ><Text style={styles.number}>6</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.numberContainer}>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '7')
            }}
          ><Text style={styles.number}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '8')
            }}
          ><Text style={styles.number}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '9')
            }}
          ><Text style={styles.number}>9</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.numberContainer}>

          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '*')
            }}
          ><Text style={[styles.number, { paddingTop: 14 }]}>*</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '0')
            }}
          ><Text style={styles.number}>0</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut + '#')
            }}
          ><Text style={[styles.number, { fontSize: 50, paddingTop: 7, paddingRight: 2 }]}>#</Text>
          </TouchableOpacity>


        </View>
        <View style={[styles.numberContainer, { justifyContent: 'center' }]}>
          <TouchableOpacity
            onPress={() => {
              setNumberInPut(numberInPut.slice(0, -1))
            }}
          >

            <View style={{
              justifyContent: 'center',
              alignItems: 'center',
              width: 75,
              height: 75,
              paddingRight: 5,
              borderRadius: 200,
              backgroundColor: colors.orange,
              borderWidth: 4,
              borderColor: 'transparent'
            }}>
              <Delete size={40} color={'black'} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}
export default Home
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#000'
  },
  text: {
    color: '#fff'
  },
  input: {
    fontSize: 50,
    color: colors.orange,
    textAlign: 'center',
    fontWeight: 'semibold',
    marginTop: 190,
    width: screenWidth * 0.85,
    height: 70,
    borderRadius: 10,
    borderBottomWidth: 4,
    borderBottomColor: colors.orange
  },
  numberContainer: {
    width: screenWidth * 0.8,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  number: {
    alignSelf: 'center',
    textAlign: 'center',
    width: 75,
    height: 75,
    fontSize: 50,
    paddingTop: 7,
    paddingRight: 2,
    backgroundColor: colors.orange,
    borderRadius: 100,
    fontWeight: 'bold'
  }
})