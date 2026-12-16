<!--
  Deux colonnes de texte côte à côte (empilées sur mobile).
    ::project-columns
    #left
    ## Colonne gauche
    Texte...

    #right
    ## Colonne droite
    Texte...
    ::
-->
<template>
    <section class="py-20 grid lg:grid-cols-2 gap-8 items-start">
        <div class="space-y-5 project-prose">
            <slot name="left" />
        </div>
        <div class="space-y-5 project-prose">
            <slot name="right" />
        </div>
    </section>
</template>
