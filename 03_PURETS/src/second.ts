interface Takephoto {
    cameraMode :string,
    filter:string,
    burst:number
}

interface Stroy {
    CreateStory():void

}

class instagram implements Takephoto{
    constructor(
        public cameraMode:string,
        public filter:string,
        public burst:number

    ){}
}

class youTube implements Takephoto, Stroy {
  constructor(
    public cameraMode: string,
    public filter: string,
    public burst: number,
    public short: string
  ) {}
  CreateStory():void{
    console.log("story watched ")
  }
}

 