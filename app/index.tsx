import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type CardType = {
  id: number;
  value: number;
  flipped: boolean;
  matched: boolean;
  seen: boolean;
};

const generateCards = (): CardType[] => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

  return [...numbers, ...numbers]
    .sort(() => Math.random() - 0.5)
    .map((num, index) => ({
      id: index,
      value: num,
      flipped: false,
      matched: false,
      seen: false,
    }));
};

export default function HomeScreen() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [disabled, setDisabled] = useState(false);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    startGame();
  }, []);

  const startGame = () => {
    setCards(generateCards());
    setSelected([]);
    setDisabled(false);
    setScore(0);
    setMoves(0);
    setWon(false);
  };

  const handleCardPress = (index: number) => {
    if (disabled) return;

    const updatedCards = [...cards];
    const card = updatedCards[index];

    if (card.flipped || card.matched) return;

    // deduct score if already seen
    if (card.seen) {
      setScore((prev) => prev - 1);
    }

    card.flipped = true;
    card.seen = true;

    const updatedSelected = [...selected, index];

    setCards(updatedCards);
    setSelected(updatedSelected);

    if (updatedSelected.length === 2) {
      setDisabled(true);
      setMoves((prev) => prev + 1);

      const [first, second] = updatedSelected;

      if (
        updatedCards[first].value ===
        updatedCards[second].value
      ) {
        updatedCards[first].matched = true;
        updatedCards[second].matched = true;

        setTimeout(() => {
          setCards([...updatedCards]);
          setSelected([]);
          setDisabled(false);

          setScore((prev) => prev + 20);

          const completed = updatedCards.every(
            (card) => card.matched
          );

          if (completed) {
            setWon(true);
          }
        }, 500);
      } else {
        setTimeout(() => {
          updatedCards[first].flipped = false;
          updatedCards[second].flipped = false;

          setCards([...updatedCards]);
          setSelected([]);
          setDisabled(false);
        }, 1000);
      }
    }
  };

  const getColor = (value: number) => {
    const colors = [
      '#ef4444',
      '#84cc16',
      '#f59e0b',
      '#8b5cf6',
      '#2563eb',
      '#ec4899',
      '#06b6d4',
      '#a16207',
    ];

    return colors[value - 1];
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          Memory Card Game
        </Text>

        <View style={styles.topContainer}>
          <View style={styles.infoBox}>
            <Text style={styles.label}>
               Score
            </Text>

            <Text style={styles.value}>
              {score}
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>
               Moves
            </Text>

            <Text style={styles.value}>
              {moves}
            </Text>
          </View>
        </View>

        <View style={styles.grid}>
          {cards.map((card, index) => (
            <TouchableOpacity
              key={card.id}
              style={[
                styles.card,
                card.matched &&
                  styles.matchedCard,
              ]}
              activeOpacity={0.8}
              disabled={disabled}
              onPress={() =>
                handleCardPress(index)
              }
            >
              <Text
                style={[
                  styles.cardText,
                  {
                    color:
                      card.flipped ||
                      card.matched
                        ? getColor(card.value)
                        : 'transparent',
                  },
                ]}
              >
                {card.value}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {won && (
          <View style={styles.winBox}>
            <Text style={styles.winTitle}>
               Congratulations!
            </Text>

            <Text style={styles.winText}>
              You matched all cards!
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={startGame}
        >
          <Text style={styles.buttonText}>
            ↻ Restart Game
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  scroll: {
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 40,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 20,
  },

  topContainer: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 25,
  },

  infoBox: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },

  label: {
    fontSize: 14,
    color: '#555',
  },

  value: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2563eb',
    marginTop: 4,
  },

  grid: {
    width: '90%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },

  matchedCard: {
    backgroundColor: '#dcfce7',
  },

  cardText: {
    fontSize: 34,
    fontWeight: '700',
  },

  winBox: {
    width: '90%',
    backgroundColor: '#dcfce7',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },

  winTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#15803d',
  },

  winText: {
    marginTop: 6,
    fontSize: 16,
    color: '#166534',
  },

  button: {
    width: '90%',
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
