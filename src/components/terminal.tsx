"use client";

import { useState, useRef, useEffect, memo, useCallback } from 'react';
import Image from 'next/image';
import { portfolioItems, socialLinks, skills, fortunes, characterStats, aboutContent } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

type Command = 'help' | 'about' | 'portfolio' | 'socials' | 'contact' | 'clear' | 'welcome' | 'skills' | 'motd' | 'date' | 'echo' | 'profile' | 'fortune' | 'source' | 'exit' | 'game' | 'stats' | 'sudo' | 'hack' | 'coffee';

type OutputLine = {
    id: number;
    type: 'input' | 'output' | 'error' | 'game' | 'component';
    content: string | React.ReactNode;
};

const user = "guest";
const host = "polyfolio.dev";
const prompt = `[${user}@${host}]$`;


const AnimatedHeader = () => {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const typingSpeed = 150;
    const phrases = ["I am Umar Razzaq.", "I am an Unreal Engine Dev.", "I am a 3D Artist.", "I am a Tech Enthusiast."];
    const period = 2000;

    useEffect(() => {
        let ticker = setInterval(() => {
            tick();
        }, typingSpeed);

        return () => { clearInterval(ticker) };
    }, [text]);

    const tick = () => {
        const i = loopNum % phrases.length;
        const fullTxt = phrases[i];

        let updatedText = isDeleting ? fullTxt.substring(0, text.length - 1) : fullTxt.substring(0, text.length + 1);
        setText(updatedText);

        if (isDeleting) {
           updatedText = fullTxt.substring(0, text.length - 1);
        } else {
           updatedText = fullTxt.substring(0, text.length + 1);
        }
        setText(updatedText);

        if (!isDeleting && updatedText === fullTxt) {
            setIsDeleting(true);
            setTimeout(() => {
                // No need to do anything here, the change will be picked up by the next tick
            }, period);

        } else if (isDeleting && updatedText === '') {
            setIsDeleting(false);
            setLoopNum(loopNum + 1);
        }
    }


    return (
        <div className="text-2xl font-bold mb-4">
            <span>{text}</span>
            <span className="caret"></span>
        </div>
    )
}

const welcomeMessage = (
    <div>
        <p>Welcome to Polyfolio, the portfolio of a passionate Unreal Engine Developer & Artist.</p>
        <p>Type <span className="text-primary/80 font-bold">'help'</span> to see a list of available commands.</p>
    </div>
);

const motdContent = `
  _ \\         |          _|         | _)       
 |   |  _ \\   |  |   |  |     _ \\   |  |   _ \\ 
 ___/  (   |  |  |   |  __|  (   |  |  |  (   |
_|    \\___/  _| \\__, | _|   \\___/  _| _| \\___/ 
                ____/                          
`;


const profileArt = `
                                                                                                                                                                          
                                                                                                    
                                             %%@@@@@@@%%%%%                                         
                                          @@@@@@@@@@@@@@@@@@@%@                                     
                                        @@@@@@@@@@@@@@@@@@@@@@@@@                                   
                                      @@@@@@@@@@@@@@@@@@@@@@@@@@@@@                                 
                                     @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@                                 
                                    @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@                                
                                    @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@                                
                                    @@@@@@@@@@@@%%########%%%@@@@@@%                                
                                    @@@@@@%%###**++===-==++++*%@@@@@                                
                                    @@@@@#*+++=---------=++++++*@@@@                                
                                    @@@@#*++++===--=*##%@%%####+*@@%-                               
                                    @@@%*#%%@@%%#*++*##%%#*****++%@*==                              
                                     @@%####%%%%%*+-=+*#*%%*%*+==*#---=                             
                                    **%#**%##%###*=--=++***++---=+*+---                             
                                    ++*#+++****++==---------::--=**=--                              
                                    ++*#+==--====+=-:-==-::::--=+**--=                              
                                     ++#++=-----=+=-:--====--==++##==                               
                                      +*#++======+****#+-====+++*#%                                 
                                       *%**++++++*#%###%####+++*#%@                                 
                                        %%#***#%%%%%#######%%*#%%@                                  
                                         @%%##%%#**+++++++=+*#%@@@                                  
                                         @@@%##*++*#%%%#+++#*#@@@                                   
                                          %@@%%%#*+*%%#++*#%%@%#                                    
                                        -=**%@@@@%#%%@%##%@@%#**                                    
                                  -::--===+***#%@@@@@@@@@@%#***%+                                   
                             ::::---======+++**##%%%%%%%##**+***#=-                                 
                        ::::::----=========++++****#####***+++=---::::                              
                   :::::-::--::------===-====+++*********+++==----:::::::                           
               --::------:-:---------------=====+++++++=====----::::-:::::::::                      
             -----------::--::::---------------=--======------::-:----::::::::::::                  
            -::-----:::::::-::-:------------::-:-::::::::::-:::::-:---:-::::::::::.::               
           --:::::-:-::::-::::::::--::::::::::::-:-:---::::::-:::::::-:::::::::::::::::-            
         -----::::--:-:::::::::---:::::::::::::::::::::::::::::::::::-:::::::-::::::::--:           
        ---:-::-::---:::-::::::::-::::-:-:::-::::::::::::::::::::::::::::::::::::::::--:--          
       ------------:---:::::::::::::::::::::-:::::::::::::::::::::::::::::::::::::::--::---         
      --:--:--:--===-=---:::-::-:::-:::-::::::::::::::-::::-::::::::::::::::::::-:::::::::-         
     ---::---=----====--:::::-:::::::::::::::::::::::::::::::::::::::::::::::.:::::-:::::::-        
    --:-:::---=----==+==--::--::-:::--:::::::::::::::::::::::::::::::::::::::::::::---::::::-       
   -----------------=+==::::----:-:-:-:::-::::::::::---:::::::::::::::::::::::::::==---:::::-       
  -----------==-----=++=---:----:::::-::::::::::::-:----:::::::::::::::::::.::::::--:::::---:-      
 --:::-------===---=+++=-:-::-----:-:-:--::--:--:-:::-:--::::::::::::::.:::::::::----:::---:::-     
=--:::::------=+=--=+*+=--------:-:-::::::::---:---:::::--:::::::::::::::::::::::----:-=----::-     
--::::::-------++-==+*+=----:-------:::-:-:-:-----::::-:-:::-:::-::::::::::::::::=-=----:---:-=     
-----:::--:-========**+=----:--::-:-:-:::-:::--:::::::::-::--::--:::::::::::::::-+-=--:--:::---     
`;


const helpContent = (
    <ul className="list-inside list-none space-y-1">
        <li><span className="font-bold w-32 inline-block">help, h</span> - Show this help message.</li>
        <li><span className="font-bold w-32 inline-block">about, ab</span> - Display a short bio.</li>
        <li><span className="font-bold w-32 inline-block">profile, pic</span> - Display my profile picture.</li>
        <li><span className="font-bold w-32 inline-block">skills, sk</span> - List my technical skills.</li>
        <li><span className="font-bold w-32 inline-block">stats, st</span> - Display my character stats.</li>
        <li><span className="font-bold w-32 inline-block">portfolio, ls</span> - List my projects.</li>
        <li><span className="font-bold w-32 inline-block">socials, soc</span> - List social media links.</li>
        <li><span className="font-bold w-32 inline-block">contact, cnt</span> - Show my email address.</li>
        <li><span className="font-bold w-32 inline-block">fortune</span> - Display a random fortune.</li>
        <li><span className="font-bold w-32 inline-block">game</span> - Play a game of Snake.</li>
        <li><span className="font-bold w-32 inline-block">source</span> - Get a link to the source code.</li>
        <li><span className="font-bold w-32 inline-block">motd</span> - Display the message of the day.</li>
        <li><span className="font-bold w-32 inline-block">date</span> - Show the current date.</li>
        <li><span className="font-bold w-32 inline-block">echo</span> - Echo back the input.</li>
        <li><span className="font-bold w-32 inline-block">clear, cls</span> - Clear the terminal screen.</li>
        <li><span className="font-bold w-32 inline-block">exit</span> - Close the terminal.</li>
    </ul>
);

const portfolioContent = (
    <div className="space-y-4">
        {portfolioItems.map(item => (
            <div key={item.id} className="flex gap-4">
                <Image src={item.imageUrl} alt={item.title} width={150} height={100} className="object-cover rounded-md border border-border" data-ai-hint={item['data-ai-hint']} />
                <div className="flex-1">
                    <p className="font-bold text-primary/90">{item.title} <span className="text-xs font-normal text-muted-foreground">({item.category})</span></p>
                    <p className="pl-2">{item.description}</p>
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="pl-2 text-primary/70 hover:underline">View Project &rarr;</a>
                </div>
            </div>
        ))}
    </div>
);


const socialsContent = (
     <ul className="list-inside list-none space-y-1">
         {socialLinks.map(link => (
            <li key={link.name}>
                <span className="font-bold w-32 inline-block">{link.name}</span>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {link.url}
                </a>
            </li>
         ))}
     </ul>
);

const contactContent = (
    <p>
        You can reach me at: <a href="mailto:email@example.com" className="hover:underline">email@example.com</a>
    </p>
);

const sourceContent = (
    <p>
        The source code for this portfolio is available on GitHub: <a href="https://github.com/your-repo/link" target="_blank" rel="noopener noreferrer" className="hover:underline">https://github.com/your-repo/link</a>
    </p>
);

const exitContent = `Goodbye! Thanks for visiting.`;

const skillsContent = (
    <div>
        {Object.entries(skills).map(([category, skillList]) => (
            <div key={category} className="mb-2">
                <p className="font-bold text-primary/90">{category}:</p>
                <ul className="pl-4 list-disc list-inside">
                    {skillList.map(skill => <li key={skill}>{skill}</li>)}
                </ul>
            </div>
        ))}
    </div>
);

const statsContent = (
    <div className="space-y-2">
        <p className="font-bold text-primary/90">CHARACTER STATS</p>
        {characterStats.map(stat => (
            <div key={stat.name} className="w-full">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium">{stat.name}</span>
                    <span className="text-sm font-medium">{stat.value} / 100</span>
                </div>
                <Progress value={stat.value} className="h-2" />
            </div>
        ))}
    </div>
);

// --- Game Logic ---

const BOARD_SIZE = 20;
const INITIAL_SNAKE_POSITION = [{ x: 10, y: 10 }];
const INITIAL_FOOD_POSITION = { x: 15, y: 15 };
const GAME_SPEED = 200;
const WIN_SCORE = 10;

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const SnakeGame = ({ onExit }: { onExit: () => void }) => {
    const [snake, setSnake] = useState(INITIAL_SNAKE_POSITION);
    const [food, setFood] = useState(INITIAL_FOOD_POSITION);
    const [direction, setDirection] = useState<Direction>('RIGHT');
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [gameWon, setGameWon] = useState(false);
    const isGameActive = !gameOver && !gameWon;

    const generateFood = () => {
        let newFoodPosition;
        do {
            newFoodPosition = {
                x: Math.floor(Math.random() * BOARD_SIZE),
                y: Math.floor(Math.random() * BOARD_SIZE),
            };
        } while (snake.some(segment => segment.x === newFoodPosition.x && segment.y === newFoodPosition.y));
        setFood(newFoodPosition);
    };
    
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isGameActive) return;
            e.preventDefault();
            switch (e.key) {
                case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
                case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
                case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
                case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [direction, isGameActive]);

    useEffect(() => {
        if (!isGameActive) return;

        const moveSnake = () => {
            setSnake(prevSnake => {
                const newSnake = [...prevSnake];
                const head = { ...newSnake[0] };

                switch (direction) {
                    case 'UP': head.y -= 1; break;
                    case 'DOWN': head.y += 1; break;
                    case 'LEFT': head.x -= 1; break;
                    case 'RIGHT': head.x += 1; break;
                }

                if (head.x < 0 || head.x >= BOARD_SIZE || head.y < 0 || head.y >= BOARD_SIZE) {
                    setGameOver(true);
                    return prevSnake;
                }

                for (let i = 1; i < newSnake.length; i++) {
                    if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
                        setGameOver(true);
                        return prevSnake;
                    }
                }

                newSnake.unshift(head);

                if (head.x === food.x && head.y === food.y) {
                    const newScore = score + 1;
                    setScore(newScore);
                    if (newScore >= WIN_SCORE) {
                        setGameWon(true);
                    } else {
                        generateFood();
                    }
                } else {
                    newSnake.pop();
                }
                
                return newSnake;
            });
        };
        
        const gameInterval = setInterval(moveSnake, GAME_SPEED);
        return () => clearInterval(gameInterval);
    }, [snake, direction, isGameActive, food.x, food.y, score]);

    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-xl mb-2">SNAKE GAME</h2>
            <p>Score: {score} / {WIN_SCORE}</p>
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
                    gridTemplateRows: `repeat(${BOARD_SIZE}, 1fr)`,
                    width: '400px',
                    height: '400px',
                    border: '1px solid hsl(var(--primary))',
                    margin: '20px 0',
                    backgroundColor: 'hsl(var(--background))'
                }}
            >
                {Array.from({ length: BOARD_SIZE * BOARD_SIZE }).map((_, i) => {
                    const x = i % BOARD_SIZE;
                    const y = Math.floor(i / BOARD_SIZE);
                    const isSnake = snake.some(seg => seg.x === x && seg.y === y);
                    const isFood = food.x === x && food.y === y;
                    const isHead = snake[0].x === x && snake[0].y === y;

                    return (
                        <div
                            key={i}
                            style={{
                                backgroundColor: isSnake
                                    ? `hsl(var(--primary))`
                                    : isFood
                                    ? `hsl(var(--destructive))`
                                    : 'transparent',
                                 boxShadow: isHead ? `0 0 5px hsl(var(--primary)), 0 0 10px hsl(var(--primary))` : 'none'
                            }}
                        />
                    );
                })}
            </div>
            {gameOver && <p className="text-destructive font-bold text-lg">GAME OVER!</p>}
            {gameWon && (
                <div className="text-primary font-bold text-lg">
                    <p>YOU WIN!</p>
                    <p>CV Unlocked!</p>
                    <a href="/cv.pdf" download className="underline hover:text-primary/80">Download My CV</a>
                </div>
            )}
             <p className="mt-4 text-sm text-muted-foreground">Use arrow keys to move. Type 'exitgame' in the terminal to quit.</p>
        </div>
    );
};
// --- End Game Logic ---

// --- Easter Egg Components ---
const sudoContent = `User not in the sudoers file. This incident will be reported.`;

const coffeeArt = `
      )  (
     (   ) )
      ) ( (
COFE_______)_
 .-'---------|  
( C|/\\/\\/\\/\\/|
 '-./\\/\\/\\/\\/|
   '_________'
    '-------'
`;

const HackingAnimation = ({ onFinished }: { onFinished: () => void }) => {
    const [lines, setLines] = useState<string[]>([]);
    const [progress, setProgress] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const randomChars = 'abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
        const generateLine = () => {
            let line = '';
            for (let i = 0; i < 100; i++) {
                line += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
            }
            return line;
        };

        const interval = setInterval(() => {
            setLines(prev => [...prev.slice(-100), generateLine()]);
            if (containerRef.current) {
                containerRef.current.scrollTop = containerRef.current.scrollHeight;
            }
        }, 50);
        
        const progressInterval = setInterval(() => {
            setProgress(p => {
                const newProgress = p + Math.random() * 5;
                if(newProgress >= 100){
                    clearInterval(interval);
                    clearInterval(progressInterval);
                    setTimeout(onFinished, 500);
                    return 100;
                }
                return newProgress;
            });
        }, 200);

        return () => {
            clearInterval(interval);
            clearInterval(progressInterval);
        };
    }, [onFinished]);

    return (
        <div className="fixed inset-0 bg-background/90 flex flex-col z-50 p-4 overflow-hidden">
            <div ref={containerRef} className="w-full flex-1 overflow-hidden font-mono text-xs text-primary/70">
                <p>Bypassing firewall... Accessing main server...</p>
                {lines.map((line, i) => <div key={i}>{line}</div>)}
            </div>
            <div className="w-full max-w-md mx-auto pt-4">
                <Progress value={progress} className="h-2" />
                <p className="text-center mt-1 text-primary">Hacking in progress... {Math.round(progress)}%</p>
            </div>
        </div>
    );
};
// --- End Easter Egg Components ---


interface TypewriterProps {
    content: string | React.ReactNode;
    onFinished: () => void;
}

const Typewriter = memo(function Typewriter({ content, onFinished }: TypewriterProps) {
    const [displayedContent, setDisplayedContent] = useState<React.ReactNode>('');
    const animationFrameRef = useRef<number>();

    useEffect(() => {
        if (typeof content === 'string') {
            let i = 0;
            const animate = () => {
                if (i < content.length) {
                    setDisplayedContent(content.substring(0, i + 1));
                    i++;
                    animationFrameRef.current = requestAnimationFrame(animate);
                } else {
                    onFinished();
                }
            };
            animationFrameRef.current = requestAnimationFrame(animate);
        } else {
            setDisplayedContent(content);
            setTimeout(onFinished, 0);
        }

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [content, onFinished]);

    return <>{displayedContent}</>;
});

let lineId = 0;

export function Terminal() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState<OutputLine[]>([{ id: lineId++, type: 'component', content: <AnimatedHeader /> }, { id: lineId++, type: 'output', content: <pre>{motdContent}</pre> }, { id: lineId++, type: 'output', content: welcomeMessage }]);
    const [isTyping, setIsTyping] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [commandHistory, setCommandHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [inGame, setInGame] = useState(false);
    const [isHacking, setIsHacking] = useState(false);


    useEffect(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
        }
    }, [output, isTyping]);
    
    useEffect(() => {
        if (!isTyping && !inGame && !isHacking) {
            inputRef.current?.focus();
        }
    }, [isTyping, inGame, isHacking]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    };

    const handleHackFinished = useCallback(() => {
        setIsHacking(false);
        setOutput(prev => [...prev, { id: lineId++, type: 'output', content: "Access Granted. Welcome back, master."}]);
    }, []);

    const submitCommand = useCallback(async (fullCommand: string) => {
        const [command, ...args] = fullCommand.split(' ');
        let newOutputLine: OutputLine | null = null;
        let commandName: Command | '' = '';

        switch(command){
            case 'h': commandName = 'help'; break;
            case 'ab': commandName = 'about'; break;
            case 'pic': commandName = 'profile'; break;
            case 'sk': commandName = 'skills'; break;
            case 'st': commandName = 'stats'; break;
            case 'ls': commandName = 'portfolio'; break;
            case 'soc': commandName = 'socials'; break;
            case 'cnt': commandName = 'contact'; break;
            case 'cls': commandName = 'clear'; break;
            default:
                if (['help', 'about', 'portfolio', 'socials', 'contact', 'clear', 'welcome', 'skills', 'motd', 'date', 'echo', 'profile', 'fortune', 'source', 'exit', 'game', 'stats', 'sudo', 'hack', 'coffee'].includes(command)){
                    commandName = command as Command;
                }
        }
        
        switch (commandName) {
            case 'welcome':
                newOutputLine = { id: lineId++, type: 'output', content: welcomeMessage };
                break;
            case 'motd':
                newOutputLine = { id: lineId++, type: 'output', content: <pre>{motdContent}</pre> };
                break;
            case 'help':
                newOutputLine = { id: lineId++, type: 'output', content: helpContent };
                break;
            case 'about':
                newOutputLine = { id: lineId++, type: 'output', content: aboutContent };
                break;
            case 'profile':
                newOutputLine = { id: lineId++, type: 'output', content: <pre>{profileArt}</pre> };
                break;
            case 'skills':
                newOutputLine = { id: lineId++, type: 'output', content: skillsContent };
                break;
            case 'stats':
                newOutputLine = { id: lineId++, type: 'output', content: statsContent };
                break;
            case 'portfolio':
                newOutputLine = { id: lineId++, type: 'output', content: portfolioContent };
                break;
            case 'socials':
                newOutputLine = { id: lineId++, type: 'output', content: socialsContent };
                break;
            case 'contact':
                newOutputLine = { id: lineId++, type: 'output', content: contactContent };
                break;
            case 'fortune':
                const randomIndexFortune = Math.floor(Math.random() * fortunes.length);
                newOutputLine = { id: lineId++, type: 'output', content: fortunes[randomIndexFortune] };
                break;
            case 'source':
                 newOutputLine = { id: lineId++, type: 'output', content: sourceContent };
                 break;
            case 'exit':
                newOutputLine = { id: lineId++, type: 'output', content: exitContent };
                setTimeout(() => window.close(), 1000);
                break;
            case 'date':
                newOutputLine = { id: lineId++, type: 'output', content: new Date().toLocaleString() };
                break;
            case 'echo':
                newOutputLine = { id: lineId++, type: 'output', content: args.join(' ') };
                break;
            case 'sudo':
                newOutputLine = { id: lineId++, type: 'error', content: sudoContent };
                break;
            case 'coffee':
                newOutputLine = { id: lineId++, type: 'output', content: <pre>{coffeeArt}</pre> };
                break;
            case 'hack':
                setIsHacking(true);
                setOutput(prev => [...prev, {id: lineId++, type: 'input', content: `${prompt} hack`}]);
                return;
            case 'game':
                setInGame(true);
                setOutput(prev => [...prev, { id: lineId++, type: 'game', content: null }]);
                return;
            case 'clear':
                 setOutput([{ id: lineId++, type: 'component', content: <AnimatedHeader /> }, { id: lineId++, type: 'output', content: <pre>{motdContent}</pre> }, { id: lineId++, type: 'output', content: welcomeMessage }]);
                return; 
            default:
                if (command.trim() !== '') {
                    const randomIndexJoke = Math.floor(Math.random() * fortunes.length);
                    const errorMessage = `bash: command not found: ${command}. \n${fortunes[randomIndexJoke]}`;
                    newOutputLine = { id: lineId++, type: 'error', content: errorMessage };
                }
        }
        
        if (newOutputLine) {
            setOutput(prev => [...prev, newOutputLine!]);
            setIsTyping(true);
        }
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (isTyping || isHacking) return;
        
        if (inGame) {
            const command = input.toLowerCase().trim();
             if (e.key === 'Enter') {
                if (command === 'exitgame') {
                    setInGame(false);
                    setInput('');
                    setOutput(prev => {
                        const newOutput = [...prev];
                        const gameIndex = newOutput.findIndex(line => line.type === 'game');
                        if (gameIndex > -1) {
                            newOutput.splice(gameIndex, 1);
                        }
                        return [
                            ...newOutput,
                            { id: lineId++, type: 'input', content: `${prompt} exitgame`},
                            { id: lineId++, type: 'output', content: 'You have exited the game.'}
                        ];
                    });
                    setIsTyping(true);
                }
            }
            return;
        }

        if (e.key === 'Enter') {
            const command = input.trim();
            const newHistoryLine: OutputLine = { id: lineId++, type: 'input', content: `${prompt} ${input}` };
            
            if (command !== '') {
                setCommandHistory(prev => [command, ...prev]);
            }
            setHistoryIndex(-1);
            
            if (command === 'hack') {
                setOutput(prev => [...prev]);
            } else {
                 setOutput(prev => [...prev, newHistoryLine]);
            }

            setInput('');
            if (command !== '') {
                submitCommand(command);
            }

        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                const newIndex = historyIndex + 1;
                setHistoryIndex(newIndex);
                setInput(commandHistory[newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                const newIndex = historyIndex - 1;
                setHistoryIndex(newIndex);
                setInput(commandHistory[newIndex]);
            } else if (historyIndex === 0) {
                 setHistoryIndex(-1);
                 setInput('');
            }
        }
    };
    
    const focusInput = () => {
        if (!isTyping && !inGame && !isHacking) {
            inputRef.current?.focus();
        }
    }
    
    const handleTypingFinished = (id: number) => {
       const lastLine = output[output.length - 1];
       if(lastLine && lastLine.id === id) {
           setIsTyping(false);
       }
    };

    const handleGameExit = () => {
        setInGame(false);
        setOutput(prev => {
            const newOutput = [...prev];
            const gameIndex = newOutput.findIndex(line => line.type === 'game');
            if (gameIndex > -1) {
                newOutput.splice(gameIndex, 1);
            }
            return [
                ...newOutput,
                { id: lineId++, type: 'output', content: 'You have exited the game.'}
            ];
        });
        setIsTyping(true);
    };


    return (
        <div 
            className={cn(
                "w-full h-[calc(100vh-4rem)] bg-background/80 backdrop-blur-sm border border-border p-4 rounded-lg overflow-hidden font-code text-sm md:text-base relative",
                isHacking && "hacking"
            )}
            onClick={focusInput}
        >
             {isHacking && <HackingAnimation onFinished={handleHackFinished} />}

            <div ref={scrollContainerRef} className="h-full overflow-y-auto">
                <div className={cn(isHacking && "opacity-0")}>
                    {output.map((line, index) => (
                        <div key={line.id} className="mb-2 whitespace-pre-wrap break-words">
                            {line.type === 'input' && <p>{line.content}</p>}
                            {line.type === 'component' && <div>{line.content}</div>}
                            {line.type === 'game' && <SnakeGame onExit={handleGameExit} />}
                            {line.type === 'output' && (
                                 <div className="text-foreground">
                                    {index === output.length - 1 && isTyping ? (
                                        <Typewriter content={line.content} onFinished={() => handleTypingFinished(line.id)} />
                                    ) : (
                                        line.content
                                    )}
                                </div>
                            )}
                            {line.type === 'error' && (
                                 <p className="text-destructive">
                                    {index === output.length - 1 && isTyping ? (
                                        <Typewriter content={line.content as string} onFinished={() => handleTypingFinished(line.id)} />
                                    ) : (
                                        line.content
                                    )}
                                </p>
                            )}
                        </div>
                    ))}
                    {!isTyping && !inGame && !isHacking && (
                        <div className="flex items-center">
                            <span className="text-primary">{prompt}</span>
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={handleInputChange}
                                onKeyDown={handleKeyDown}
                                className="flex-1 bg-transparent border-none text-foreground focus:outline-none pl-2"
                                autoFocus
                                spellCheck="false"
                                autoCapitalize="off"
                                autoComplete="off"
                                disabled={isTyping || isHacking}
                            />
                            <span className="caret"></span>
                        </div>
                    )}
                     {inGame && !isTyping && (
                         <div className="flex items-center mt-auto">
                             <span className="text-primary">{prompt}</span>
                             <input
                                 ref={inputRef}
                                 type="text"
                                 value={input}
                                 onChange={handleInputChange}
                                 onKeyDown={handleKeyDown}
                                 className="flex-1 bg-transparent border-none text-foreground focus:outline-none pl-2"
                                 autoFocus
                                 spellCheck="false"
                                 autoCapitalize="off"
                                 autoComplete="off"
                                 placeholder="Type 'exitgame' and press Enter to quit"
                             />
                              <span className="caret"></span>
                         </div>
                     )}
                </div>
            </div>
        </div>
    );
}
