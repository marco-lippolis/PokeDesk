
export default function PokeCard({poke}) {
    return (
        <>
            <div class="card relative">
                <div class="card-inner">
                    <div class="card-front">
                        {/* <button className="absolute top-1 right-1 cursor-pointer">
                            <svg className=" w-6 h-6 text-yellow-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
                            </svg>
                        </button> */}

                        <figure className=" rounded-t-lg h-50 mb-20 px-10 pt-10 flex flex-col">
                            <img src={poke.sprites.other.showdown.front_default} alt="" className="" />
                            <h1 className="capitalize text-[20px] card-title">{poke.name}</h1>
                        </figure>
                    </div>

                    <div class="card-back flex flex-col content-between">
                        <h1 className="capitalize text-[20px] card-title">{poke.name}</h1>
                        <p className="text-[15px]">#{poke.order}</p>
                        <h3>{poke.types.map((t) => t.type.name).join(", ")}</h3>
                        <div className="card-actions">
                            <button className="btn btn-primary">see more</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
