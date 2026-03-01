import styles from './TopPlayer.module.css';

export default function TopPlayer() {
    const players = [
        { rank: '01', name: 'Apex_Dev', avatar: '#FFA500', points: 4120 },
        { rank: '02', name: 'ZeroLatency', avatar: '#87CEEB', points: 3945 },
        { rank: '03', name: 'Latency', avatar: 'red', points: 3998 },
        { rank: '13', name: 'You', avatar: '#A9A9A9', points: 850 },
        { rank: '14', name: 'DevSlayer', avatar: '#808080', points: 845, highlighted: true },
    ];

    return (
        <section className={`${styles['leaderboard-section']} container-large`}>
            <div className={styles['section-content']}>
                <div className={styles['section-header']}>
                    <h1 className={styles['section-title']}>Top Players</h1>
                    <p className={styles['section-subtitle']}>The best of the best. Can you knock them off the throne?</p>
                </div>

                <div className={styles['leaderboard-card']}>
                    <div className={styles['table-header']}>
                        <div className={`${styles['col']} ${styles['rank-col']}`}>RANK</div>
                        <div className={`${styles['col']} ${styles['player-col']}`}>PLAYER</div>
                        <div className={`${styles['col']} ${styles['rp-col']}`}>RP</div>
                    </div>

                    <div className={styles['table-body']}>
                        {players.map((player, index) => (
                            <div
                                key={index}
                                className={`${styles['table-row']} ${player.highlighted ? styles['highlighted'] : ''}`}
                            >
                                <div className={`${styles['col']} ${styles['rank-col']}`}>#{player.rank}</div>
                                <div className={`${styles['col']} ${styles['player-col']}`}>
                                    <div className={styles['player-info']}>
                                        <div
                                            className={styles['player-avatar']}
                                            style={{ backgroundColor: player.avatar }}
                                        ></div>
                                        <span className={styles['player-name']}>{player.name}</span>
                                    </div>
                                </div>
                                <div className={`${styles['col']} ${styles['rp-col']}`}>{player.points.toLocaleString()} RP</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles['card-footer']}>
                    <a href="#" className={styles['view-full-link']}>
                        View Full Leaderboard
                    </a>
                </div>
            </div>
        </section>
    );
}
