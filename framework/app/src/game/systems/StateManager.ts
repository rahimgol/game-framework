class StateManager {
    private static state = {
        players: [],
        score: 0,
    };

    static get() {
        return this.state;
    }

    static reset() {
        this.state = { players: [], score: 0 };
    }
}

export default StateManager;
