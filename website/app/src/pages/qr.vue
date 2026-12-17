<template>
    <NuxtLayout>
        <section class="min-h-screen flex flex-col items-center justify-center pt-28 pb-16 px-6 relative overflow-hidden">
            <div class="absolute inset-0 opacity-20 pointer-events-none">
                <div class="absolute top-[15%] left-[10%] w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
                <div class="absolute bottom-[10%] right-[15%] w-64 h-64 bg-rose-500 rounded-full blur-3xl"></div>
            </div>

            <!-- Carte de visite -->
            <div class="relative z-10 w-full max-w-sm rounded-3xl border border-slate-200 dark:border-neutral-800 bg-white/90 dark:bg-neutral-950/90 backdrop-blur shadow-xl p-8 text-center space-y-6">
                <div class="space-y-1">
                    <h1 class="text-3xl font-bold text-rose-500 dark:text-rose-400">Maxence Bessi</h1>
                    <p class="text-gray-700 dark:text-gray-300">Développeur Full Stack</p>
                </div>

                <!-- Le QR reste noir sur blanc, même en mode sombre, pour être lisible par tous les lecteurs -->
                <div class="mx-auto w-64 max-w-full rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:ring-neutral-700">
                    <div class="w-full aspect-square" role="img" :aria-label="`QR code vers ${SITE_URL}`" v-html="svg" />
                </div>

                <p class="text-sm font-mono text-gray-500 dark:text-gray-400">maxence-bessi.com</p>

                <div class="grid grid-cols-2 gap-2">
                    <UButton v-if="canShare" icon="i-lucide-share-2" color="primary" class="justify-center col-span-2" @click="share">
                        Partager
                    </UButton>
                    <UButton :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'" color="neutral" variant="soft"
                        class="justify-center col-span-2" @click="copy">
                        {{ copied ? 'Lien copié' : 'Copier le lien' }}
                    </UButton>
                    <UButton icon="i-lucide-download" color="neutral" variant="outline" class="justify-center" @click="downloadSvg">
                        SVG
                    </UButton>
                    <UButton icon="i-lucide-image-down" color="neutral" variant="outline" class="justify-center" @click="downloadPng">
                        PNG
                    </UButton>
                </div>
            </div>
        </section>
    </NuxtLayout>
</template>

<script setup lang="ts">
import { encode } from 'uqr'

/** Le QR code pointe toujours vers la racine du site */
const SITE_URL = 'https://maxence-bessi.com'
const FILE_NAME = 'qr-maxence-bessi'

defineMeta({
    title: "QR code - Maxence Bessi",
    description: "Scannez ce QR code pour ouvrir le portfolio de Maxence Bessi, développeur Full Stack.",
    image: {
        component: "Base",
        props: {
            headline: "Carte de visite",
            title: "Maxence Bessi",
            description: "Scannez le QR code pour ouvrir le portfolio."
        }
    }
})

// Page utilitaire (carte de visite) : utile en partage, sans intérêt dans les résultats de recherche
useSeoMeta({ robots: 'noindex, follow' })

/** SVG en un seul <path> : net à toutes les tailles, rendu côté serveur */
const svg = (() => {
    const { data, size } = encode(SITE_URL, { ecc: 'M', border: 2 })
    let d = ''
    data.forEach((row, y) => row.forEach((dark, x) => {
        if (dark) d += `M${x} ${y}h1v1h-1z`
    }))
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="100%" height="100%" shape-rendering="crispEdges">`
        + `<rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`
})()

function triggerDownload(href: string, name: string) {
    const a = document.createElement('a')
    a.href = href
    a.download = name
    a.click()
}

function downloadSvg() {
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    triggerDownload(url, `${FILE_NAME}.svg`)
    URL.revokeObjectURL(url)
}

function downloadPng() {
    const img = new Image()
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = 1024
        const ctx = canvas.getContext('2d')!
        ctx.imageSmoothingEnabled = false
        ctx.drawImage(img, 0, 0, 1024, 1024)
        URL.revokeObjectURL(url)
        triggerDownload(canvas.toDataURL('image/png'), `${FILE_NAME}.png`)
    }
    img.src = url
}

const copied = ref(false)
async function copy() {
    await navigator.clipboard.writeText(SITE_URL)
    copied.value = true
    setTimeout(() => copied.value = false, 2000)
}

const canShare = ref(false)
async function share() {
    try {
        await navigator.share({ title: 'Maxence Bessi - Développeur Full Stack', url: SITE_URL })
    } catch {
        // partage annulé par l'utilisateur
    }
}

// Pas de pied de page "Travaillons ensemble" sur la carte
const showFooter = useState('showFooter', () => true)
showFooter.value = false
onBeforeUnmount(() => showFooter.value = true)

onMounted(() => {
    canShare.value = typeof navigator.share === 'function'
})
</script>
