import React from 'react';import {registerRoot,Composition} from 'remotion';import {Misi} from './Misi.jsx';
registerRoot(()=><Composition id="Misi" component={Misi} width={1920} height={1080} fps={30} durationInFrames={1920}/>);
