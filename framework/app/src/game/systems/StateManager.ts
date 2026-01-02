interface GameState {
    players: Array<{ role: string; category: string }>;
    currentPlayer: number;
    secret: string | null;
    category: string | null;
    numPlayers: number;
    numSpies: number;
    timerMinutes: number;
    timerRemaining: number;
    gameStarted: boolean;
    rolesAssigned: boolean;
    timerInterval: number | null;
    useOpenAI: boolean;
    language: string;
}

export class StateManager {
    private static state: GameState = {
        players: [],
        currentPlayer: 0,
        secret: null,
        category: null,
        numPlayers: 5,
        numSpies: 1,
        timerMinutes: 5,
        timerRemaining: 0,
        gameStarted: false,
        rolesAssigned: false,
        timerInterval: null,
        useOpenAI: false,
        language: 'English'
    };

    static get(): GameState {
        return this.state;
    }

    static getState<K extends keyof GameState>(key: K): GameState[K] {
        return this.state[key];
    }

    static setState<K extends keyof GameState>(key: K, value: GameState[K]): void {
        this.state[key] = value;
    }

    static updateState(updates: Partial<GameState>): void {
        this.state = { ...this.state, ...updates };
    }

    static reset(): void {
        if (this.state.timerInterval) {
            clearInterval(this.state.timerInterval);
        }
        this.state = {
            players: [],
            currentPlayer: 0,
            secret: null,
            category: null,
            numPlayers: 5,
            numSpies: 1,
            timerMinutes: 5,
            timerRemaining: 0,
            gameStarted: false,
            rolesAssigned: false,
            timerInterval: null,
            useOpenAI: false,
            language: 'English'
        };
    }
}
